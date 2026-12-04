-- Signed self-declaration form (page 2 of the enrollment form), uploaded by the college.
-- Optional when registering; required before the registration can be approved.
alter table student_registrations add column self_declaration_url text not null default '';
