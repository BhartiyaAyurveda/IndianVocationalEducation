-- Certificate in Hotel Management (CHM, course ID CHM/Q1001, 6 months): its five subjects.
-- Marks split like the other courses (theory 60 + practical 20 + CA 20); the admin can change it under Subjects.
insert into subjects (course_slug, year_no, code, name, theory_max, practical_max, ca_max, sort_order) values
  ('certificate-hotel-management', 1, 'CHM101', 'Introduction to Hotel Management',       60, 20, 20, 1),
  ('certificate-hotel-management', 1, 'CHM102', 'Food Production and Kitchen Management', 60, 20, 20, 2),
  ('certificate-hotel-management', 1, 'CHM103', 'Food and Beverage Services',             60, 20, 20, 3),
  ('certificate-hotel-management', 1, 'CHM104', 'Housekeeping Management',                60, 20, 20, 4),
  ('certificate-hotel-management', 1, 'CHM105', 'Front Office Operations',                60, 20, 20, 5)
on conflict (course_slug, lower(code)) do nothing;
