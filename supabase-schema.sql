-- Create the registrations table
create table registrations (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  dob date not null,
  email text not null,
  phone text not null,
  gender text not null,
  college text not null,
  roll_no text not null,
  branch text not null,
  year text not null,
  acad_email text,
  exp_level text not null,
  languages text[] not null,
  had_prev_project boolean not null,
  project_desc text,
  topics text[] not null,
  hopes_gain text not null,
  city text not null,
  travel_assistance boolean not null,
  dietary text,
  emergency_contact text not null,
  referral text not null,
  additional_comments text,
  terms_agreed boolean not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table registrations enable row level security;

-- Allow anyone to register (Insert policy)
create policy "Allow anonymous registrations"
  on registrations for insert
  with check (true);

-- Optional: Allow users to view their own registration if they have an email claim
-- (Requires Supabase Auth, which is not implemented here but good to have)
-- create policy "Users can view own registration"
--   on registrations for select
--   using (email = auth.jwt() ->> 'email');
