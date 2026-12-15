-- The council was renamed (Indian Technical Vocational and Training Education Council),
-- so enrollment numbers now start with ITVTEC instead of IVEC. The rest of the number stays:
-- IVEC01232401 -> ITVTEC01232401. lib/numbers.ts makes new ones with the same prefix.

-- 1. Existing students.
update student_registrations
set enrollment_no = 'ITVTEC' || substr(enrollment_no, 5)
where enrollment_no ~ '^IVEC[0-9]';

-- 2. Counters, so new numbers continue after the last serial instead of starting again at 01.
--    An enrollment counter is IVEC + 6 digits. A roll-number counter (college initials + 6 digits)
--    looks the same only for a college whose initials are IVEC, so skip any prefix a roll number uses.
with moved as (
  delete from number_counters c
  where c.prefix ~ '^IVEC[0-9]{6}$'
    and not exists (select 1 from exam_entries e where e.roll_no like c.prefix || '%')
  returning c.prefix, c.last_value
)
insert into number_counters (prefix, last_value)
select 'ITVTEC' || substr(prefix, 5), last_value from moved
on conflict (prefix) do update set last_value = greatest(number_counters.last_value, excluded.last_value);
