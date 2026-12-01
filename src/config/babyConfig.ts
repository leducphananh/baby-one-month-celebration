export type Locale = 'vi' | 'en';

export interface GalleryPhotoConfig {
  id: string;
  src: string;
  dayLabel: Record<Locale, string>;
  caption: Record<Locale, string>;
  alt: Record<Locale, string>;
}

export interface NurseryMemoryConfig {
  id: 'teddy' | 'bottle' | 'toy';
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  memory: Record<Locale, string>;
  dateNote: Record<Locale, string>;
}

export interface BabyEventConfig {
  baby: {
    name: string;
    shortName: string;
    gender: 'neutral' | 'boy' | 'girl';
    genderLabel: Record<Locale, string>;
    dateOfBirthISO: string;
    dateOfBirthDisplay: Record<Locale, string>;
    birthWeight: string;
    birthHeight: string;
    parentsNames: Record<Locale, string>;
  };
  event: {
    celebrationDateISO: string;
    celebrationEndISO: string;
    dateDisplay: Record<Locale, string>;
    timeDisplay: Record<Locale, string>;
    venueName: Record<Locale, string>;
    venueAddress: Record<Locale, string>;
    googleMapsUrl: string;
    calendarTitle: Record<Locale, string>;
    calendarDescription: Record<Locale, string>;
  };
  gallery: GalleryPhotoConfig[];
  nurseryMemories: NurseryMemoryConfig[];
  bank: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
    branch: string;
    transferNote: string;
    qrImageUrl?: string; // Leave empty to show built-in pixel QR frame
  };
  audio: {
    // Optional custom audio file URLs. When empty, built-in 16-bit Web Audio lullaby & SFX synthesizer is used.
    lullabyBgmUrl: string;
    celebrationBgmUrl: string;
    sfxCollectUrl: string;
  };
  backend: {
    // Future Supabase integration placeholders (kept empty until configured)
    supabaseUrl: string;
    supabaseAnonKey: string;
    rsvpTable: string;
    wishesTable: string;
  };
}

/**
 * CENTRALIZED BABY & CELEBRATION CONFIGURATION
 * Edit all baby details, event date/venue, gallery photos, memories,
 * bank gift info, and audio URLs in this single file.
 */
export const BABY_CONFIG: BabyEventConfig = {
  baby: {
    name: 'Lê Phan Anh Khoa (Em Khoai)',
    shortName: 'Em Khoai',
    gender: 'boy',
    genderLabel: {
      vi: 'Hoàng tử nhỏ của ba mẹ',
      en: 'Our Sweet Little Boy',
    },
    dateOfBirthISO: '2026-11-05',
    dateOfBirthDisplay: {
      vi: '05/11/2026',
      en: 'November 5, 2026',
    },
    birthWeight: '3.3 kg',
    birthHeight: '50 cm',
    parentsNames: {
      vi: 'Gia đình Ba Phan Anh & Mẹ Ngọc Yến',
      en: 'Mom Ngọc Yến & Dad Phan Anh',
    },
  },
  event: {
    celebrationDateISO: '2026-12-06T09:00:00+07:00',
    celebrationEndISO: '2026-12-06T17:00:00+07:00',
    dateDisplay: {
      vi: 'Chủ Nhật, 06/12/2026',
      en: 'Sunday, December 6, 2026',
    },
    timeDisplay: {
      vi: '',
      en: '',
    },
    venueName: {
      vi: 'Nhà riêng',
      en: 'Family Residence',
    },
    venueAddress: {
      vi: 'Số nhà 279, đường Vân Canh, Sơn Đồng, Hà Nội',
      en: '279 Van Canh Street, Son Dong, Hanoi',
    },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=279+%C4%91%C6%B0%E1%BB%9Dng+V%C3%A2n+Canh%2C+S%C6%A1n+%C4%90%E1%BB%93ng%2C+H%C3%A0+N%E1%BB%99i',
    calendarTitle: {
      vi: 'Tiệc Đầy Tháng Em Khoai (Lê Phan Anh Khoa)',
      en: 'One-Month Celebration for Em Khoai (Le Phan Anh Khoa)',
    },
    calendarDescription: {
      vi: 'Trân trọng kính mời bạn đến chung vui trong bữa tiệc đầy tháng tròn 1 tháng tuổi của Em Khoai cùng gia đình Ba Phan Anh & Mẹ Ngọc Yến!',
      en: 'Warmly inviting you to join our family in celebrating Em Khoai’s joyful one-month celebration (Đầy Tháng)!',
    },
  },
  gallery: [
    {
      id: 'photo-1',
      src: '/src/assets/images/baby_gallery_day1_sleep_1796010103396.jpg',
      dayLabel: { vi: 'Ngày 1', en: 'Day 1' },
      caption: {
        vi: 'Giấc ngủ bình yên đầu tiên trong chiếc khăn len ấm áp.',
        en: 'First peaceful nap wrapped in a warm knitted swaddle.',
      },
      alt: {
        vi: 'Em Khoai ngủ ngon trong khăn len kem dưới nắng sớm',
        en: 'Em Khoai sleeping peacefully in a cream knitted swaddle',
      },
    },
    {
      id: 'photo-2',
      src: '/src/assets/images/baby_gallery_tiny_hands_1796010104777.jpg',
      dayLabel: { vi: 'Ngày 5', en: 'Day 5' },
      caption: {
        vi: 'Bàn tay tí hon nắm chặt ngón tay ba mẹ không rời.',
        en: 'Tiny fingers holding tightly onto mom and dad.',
      },
      alt: {
        vi: 'Bàn tay nhỏ xíu của bé nắm lấy ngón tay ba mẹ',
        en: 'Newborn baby tiny hand holding parent finger',
      },
    },
    {
      id: 'photo-3',
      src: '/src/assets/images/baby_gallery_sweet_yawn_1796010105804.jpg',
      dayLabel: { vi: 'Ngày 12', en: 'Day 12' },
      caption: {
        vi: 'Cái ngáp ngủ siêu cưng bên cạnh bạn thỏ bông.',
        en: 'A tiny sleepy yawn right next to little bunny friend.',
      },
      alt: {
        vi: 'Bé ngáp ngủ đáng yêu bên cạnh thỏ len trên chăn pastel',
        en: 'Cute newborn baby yawning next to a knitted plush bunny',
      },
    },
    {
      id: 'photo-4',
      src: '/src/assets/images/baby_gallery_first_smile_1796010106835.jpg',
      dayLabel: { vi: 'Ngày 19', en: 'Day 19' },
      caption: {
        vi: 'Nụ cười mỉm ngọt ngào trong giấc mơ trưa đầy nắng.',
        en: 'A sweet little smile during a sunlit afternoon dream.',
      },
      alt: {
        vi: 'Bé mỉm cười dịu dàng trong bộ đồ len kem dưới ánh nắng',
        en: 'One-month-old baby smiling gently in sleep on sunlit bed',
      },
    },
    {
      id: 'photo-5',
      src: '/src/assets/images/baby_gallery_tiny_feet_1796010109333.jpg',
      dayLabel: { vi: 'Ngày 25', en: 'Day 25' },
      caption: {
        vi: 'Đôi bàn chân bé xíu sẵn sàng cho những chuyến phiêu lưu.',
        en: 'Little toes ready for a lifetime of cozy adventures.',
      },
      alt: {
        vi: 'Đôi chân nhỏ xíu của bé đặt cạnh đôi giày len pastel',
        en: 'Newborn tiny feet beside handmade pastel knitted booties',
      },
    },
    {
      id: 'photo-6',
      src: '/src/assets/images/baby_gallery_family_love_1796010108862.jpg',
      dayLabel: { vi: 'Ngày 30', en: 'Day 30' },
      caption: {
        vi: 'Tròn 30 ngày bé nằm gọn trong vòng tay yêu thương của ba mẹ.',
        en: 'Thirty wonderful days safely cradled in parents’ love.',
      },
      alt: {
        vi: 'Bé ngủ bình yên trong vòng tay chở che của ba và mẹ',
        en: 'Sleeping baby surrounded tenderly by both parents hands',
      },
    },
  ],
  nurseryMemories: [
    {
      id: 'teddy',
      title: { vi: 'GẤU BÔNG NHỎ', en: 'TEDDY BEAR' },
      description: {
        vi: 'Luôn sẵn sàng cho một cái ôm thật ấm.',
        en: 'Always ready for a little cuddle.',
      },
      memory: {
        vi: 'Mỗi tối trước khi ngủ, bé lại dụi má vào chiếc khăn mềm bên cạnh bạn gấu nhỏ và chìm vào giấc mơ êm ái.',
        en: 'Every evening before bedtime, our little one snuggles close to the soft teddy and drifts into the sweetest dreams.',
      },
      dateNote: { vi: 'Kỷ niệm tuần đầu tiên', en: 'Week 1 Memory' },
    },
    {
      id: 'bottle',
      title: { vi: 'BÌNH SỮA ẤM', en: 'MILK BOTTLE' },
      description: {
        vi: 'Những bữa ăn nhỏ, những hành trình lớn.',
        en: 'Little meals, big adventures.',
      },
      memory: {
        vi: 'Cứ 3 tiếng một lần là "nhiệm vụ nạp năng lượng"! Nhìn đôi má phúng phính mút sữa ngon lành khiến ba mẹ quên hết mệt mỏi.',
        en: 'Every three hours brings a cozy recharge quest! Watching those chubby cheeks enjoy warm milk melts every bit of tiredness away.',
      },
      dateNote: { vi: 'Kỷ niệm tuần thứ 2', en: 'Week 2 Memory' },
    },
    {
      id: 'toy',
      title: { vi: 'LỤC LẠC ĐỒ CHƠI', en: 'BABY TOY' },
      description: {
        vi: 'Mỗi khoảnh khắc nhỏ là một khám phá mới.',
        en: 'Every little moment is a new discovery.',
      },
      memory: {
        vi: 'Lần đầu tiên đôi mắt tròn xoe chăm chú dõi theo tiếng lục lạc leng keng — thế giới diệu kỳ của bé đang mở ra từng ngày.',
        en: 'The very first time wide curious eyes followed the gentle chime of the rattle — a magical new world opening day by day.',
      },
      dateNote: { vi: 'Kỷ niệm tuần thứ 4', en: 'Week 4 Memory' },
    },
  ],
  bank: {
    bankName: 'Vietcombank (Ngân hàng TMCP Ngoại thương Việt Nam)',
    accountNumber: '0123 4567 8910',
    accountHolder: 'NGUYEN MINH KHOI',
    branch: 'Chi nhánh TP. Hồ Chí Minh',
    transferNote: 'Chuc mung day thang Em Khoai',
    qrImageUrl: '',
  },
  audio: {
    lullabyBgmUrl: '',
    celebrationBgmUrl: '',
    sfxCollectUrl: '',
  },
  backend: {
    supabaseUrl: '',
    supabaseAnonKey: '',
    rsvpTable: 'rsvp_responses',
    wishesTable: 'baby_wishes',
  },
};
