-- =========================================================================
-- PIXEL BABY ADVENTURE DATABASE SCHEMA (SUPABASE POSTGRESQL DDL)
-- Dự án: Thiệp Mời Tiệc Đầy Tháng Online (One-Month Baby Celebration)
-- Hướng dẫn: Copy toàn bộ script này dán vào Supabase SQL Editor và bấm Run.
-- =========================================================================

-- 1. BẢNG XÁC NHẬN THAM GIA (RSVP)
create table if not exists public.rsvp_responses (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    guest_name text not null,
    phone text,
    attending boolean default true not null,
    guest_count integer default 1 not null check (guest_count >= 0 and guest_count <= 10),
    message text,
    submitted_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.rsvp_responses enable row level security;

create policy "Allow public to submit RSVP"
on public.rsvp_responses
for insert
to anon, authenticated
with check (true);

create policy "Allow select RSVP"
on public.rsvp_responses
for select
to anon, authenticated
using (true);

-- 2. BẢNG SỔ LƯU BÚT & LỜI CHÚC ĐẾN BÉ (REALTIME WISHES)
create table if not exists public.baby_wishes (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    sender text not null,
    message text not null,
    relationship text default 'friend' check (relationship in ('family', 'relative', 'friend', 'colleague', 'other')),
    likes_count integer default 0 not null check (likes_count >= 0)
);

alter table public.baby_wishes enable row level security;

create policy "Allow public to read baby wishes"
on public.baby_wishes
for select
to anon, authenticated
using (true);

create policy "Allow public to insert baby wishes"
on public.baby_wishes
for insert
to anon, authenticated
with check (true);

create policy "Allow public to update baby wishes likes"
on public.baby_wishes
for update
to anon, authenticated
using (true)
with check (true);

-- 3. FUNCTION TĂNG LƯỢT THẢ TIM CHO LỜI CHÚC (RPC)
create or replace function increment_baby_wish_like(entry_id uuid)
returns void as $$
begin
  update public.baby_wishes
  set likes_count = likes_count + 1
  where id = entry_id;
end;
$$ language plpgsql security definer;

-- 4. BẬT REALTIME CHO BẢNG BABY_WISHES (Hiển thị lời chúc tức thì)
alter publication supabase_realtime add table public.baby_wishes;

-- 5. SEED LỜI CHÚC MẪU BAN ĐẦU
insert into public.baby_wishes (sender, message, relationship, likes_count)
values
  ('Ông Bà Nội & Ông Bà Ngoại', 'Chúc cháu yêu tròn 1 tháng tuổi thật ngoan ngoãn, hay ăn chóng lớn và luôn ngập tràn tiếng cười!', 'family', 12),
  ('Cô Út & Chú Hai', 'Chào mừng ngôi sao nhỏ đến với đại gia đình! Mong từng ngày được bế bé trong tiệc đầy tháng nhé!', 'relative', 8)
on conflict do nothing;
