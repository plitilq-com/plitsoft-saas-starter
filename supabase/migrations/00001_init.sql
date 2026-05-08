-- Initial schema — replaced by the build agent based on the user spec.
-- The decompose-spec Edge Fn emits a real schema into this file.
create table if not exists public._placeholder (id uuid primary key default gen_random_uuid());
