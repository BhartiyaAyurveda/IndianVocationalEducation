-- The server talks to the database with the secret key (role service_role). Tables created over a direct
-- connection don't get Supabase's default grants, so give them to service_role only. anon and
-- authenticated (the public keys) keep no access at all.
grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
grant execute on function next_number(text) to service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to service_role;
alter default privileges in schema public grant usage, select on sequences to service_role;

revoke all on all tables in schema public from anon, authenticated;
