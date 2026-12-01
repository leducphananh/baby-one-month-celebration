import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { BABY_CONFIG } from '@/config/babyConfig';
import {
  hasLikelySpamContent,
  hasSuspiciousRepetition,
  hasUrlOrContact,
  isValidVietnamPhone,
  normalizeSpaces,
} from '@/lib/spam';
import { getSupabaseClient } from '@/lib/supabase';

interface RSVPRequestBody {
  guestName?: string;
  phone?: string;
  attending?: boolean | string;
  guestCount?: number | string;
  message?: string;
  website?: string; // Honeypot anti-bot field
}

const getEnv = (key: string): string | null => {
  const value = process.env[key]?.trim();
  return value ? value : null;
};

const getSheetsClient = () => {
  const clientEmail = getEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  let privateKey = getEnv('GOOGLE_PRIVATE_KEY');

  if (!clientEmail || !privateKey) {
    return null;
  }

  if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
    privateKey = privateKey.slice(1, -1);
  }
  privateKey = privateKey.replace(/\\n/g, '\n');

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
};

export async function POST(req: NextRequest) {
  try {
    const raw = (await req.json()) as RSVPRequestBody;

    // 1. Honeypot check
    if (typeof raw.website === 'string' && raw.website.trim()) {
      return NextResponse.json(
        { success: false, message: 'Yêu cầu không hợp lệ.' },
        { status: 400 }
      );
    }

    const guestName =
      typeof raw.guestName === 'string' ? normalizeSpaces(raw.guestName) : '';
    const phone =
      typeof raw.phone === 'string' ? normalizeSpaces(raw.phone) : '';
    const message =
      typeof raw.message === 'string' ? normalizeSpaces(raw.message) : '';

    // 2. Validate guest name
    if (
      !guestName ||
      guestName.length < 2 ||
      guestName.length > 60 ||
      hasSuspiciousRepetition(guestName)
    ) {
      return NextResponse.json(
        {
          success: false,
          code: 'INVALID_NAME',
          message: 'Vui lòng nhập tên hợp lệ (từ 2 đến 60 ký tự).',
        },
        { status: 400 }
      );
    }

    // 3. Validate optional phone if provided
    if (phone && !isValidVietnamPhone(phone)) {
      return NextResponse.json(
        {
          success: false,
          code: 'INVALID_PHONE',
          message: 'Số điện thoại chưa đúng định dạng Việt Nam (10 chữ số).',
        },
        { status: 400 }
      );
    }

    // 4. Validate optional message
    if (
      message.length > 300 ||
      hasSuspiciousRepetition(message) ||
      hasLikelySpamContent(message) ||
      hasUrlOrContact(message)
    ) {
      return NextResponse.json(
        {
          success: false,
          code: 'INVALID_MESSAGE',
          message: 'Nội dung lời nhắn quá dài hoặc chứa liên kết không hợp lệ.',
        },
        { status: 400 }
      );
    }

    const attending =
      raw.attending === true ||
      raw.attending === 'true' ||
      raw.attending === 'yes';
    const parsedCount = Number(raw.guestCount);
    const guestCount = attending
      ? Math.max(1, Math.min(10, Number.isFinite(parsedCount) ? parsedCount : 1))
      : 0;

    const now = new Date();
    const timestamp = now.toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const userAgent = req.headers.get('user-agent') ?? '';
    const forwardedFor = req.headers.get('x-forwarded-for') ?? '';
    const realIp = req.headers.get('x-real-ip') ?? '';
    const ipAddress =
      (forwardedFor ? forwardedFor.split(',')[0].trim() : '') || realIp || '';

    let savedToGoogleSheets = false;
    let savedToSupabase = false;
    let googleSheetError: string | null = null;

    // Primary: Google Sheets v4 Service Account
    const sheetId = getEnv('GOOGLE_SHEET_ID');
    const sheetName = getEnv('GOOGLE_SHEET_NAME');
    const sheets = getSheetsClient();

    if (sheetId && sheets) {
      const rowData = [
        timestamp,
        guestName,
        phone,
        attending ? 'Có' : 'Không',
        guestCount.toString(),
        message,
        userAgent,
        ipAddress,
      ];

      try {
        const targetRange = sheetName ? `${sheetName}!A:H` : 'A:H';
        await sheets.spreadsheets.values.append({
          spreadsheetId: sheetId,
          range: targetRange,
          valueInputOption: 'RAW',
          requestBody: { values: [rowData] },
        });
        savedToGoogleSheets = true;
      } catch (primaryErr: unknown) {
        try {
          await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: 'A:H',
            valueInputOption: 'RAW',
            requestBody: { values: [rowData] },
          });
          savedToGoogleSheets = true;
        } catch (fallbackErr: unknown) {
          googleSheetError =
            fallbackErr instanceof Error
              ? fallbackErr.message
              : primaryErr instanceof Error
                ? primaryErr.message
                : 'Google Sheets append failed';
          console.error('Google Sheets Service Account error:', googleSheetError);
        }
      }
    }

    // Secondary / Realtime DB: Supabase backup
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase
          .from(BABY_CONFIG.backend.rsvpTable)
          .insert([
            {
              guest_name: guestName,
              phone: phone || null,
              attending,
              guest_count: guestCount,
              message: message || null,
              submitted_at: now.toISOString(),
            },
          ]);
        if (!error) {
          savedToSupabase = true;
        }
      }
    } catch {
      // Non-fatal backup layer
    }

    const persistedToBackend = savedToGoogleSheets || savedToSupabase;

    return NextResponse.json({
      success: true,
      persistedToBackend,
      mode: savedToGoogleSheets
        ? 'google_sheet'
        : savedToSupabase
          ? 'supabase'
          : 'local',
      warning: googleSheetError,
      data: {
        guestName,
        phone,
        attending,
        guestCount,
        message,
        submittedAt: now.toISOString(),
      },
    });
  } catch (err) {
    console.error('RSVP API route error:', err);
    return NextResponse.json(
      {
        success: false,
        message: 'Có lỗi xảy ra khi xử lý yêu cầu. Vui lòng thử lại sau.',
      },
      { status: 500 }
    );
  }
}
