BEGIN;

WITH sequence_state AS (
  SELECT last_value, is_called
  FROM public.forestillinger_id_seq
),
table_state AS (
  SELECT MAX(id) AS max_id
  FROM public.forestillinger
)
SELECT setval(
  pg_get_serial_sequence('public.forestillinger', 'id'),
  GREATEST(sequence_state.last_value, COALESCE(table_state.max_id, 1)),
  sequence_state.is_called OR table_state.max_id IS NOT NULL
)
FROM sequence_state
CROSS JOIN table_state;

COMMIT;
