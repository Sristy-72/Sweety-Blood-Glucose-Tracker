INSERT INTO readings (user_id, reading_date, slot, value)
VALUES
-- September readings
(1, '2026-09-01', 'MORNING_FASTING', 100),
(1, '2026-09-10', 'AFTER_BREAKFAST', 145),
(1, '2026-09-15', 'AFTER_LUNCH', 160),
(1, '2026-09-20', 'AFTER_DINNER', 135),
(1, '2026-09-30', 'MORNING_FASTING', 110),

-- October readings
(1, '2026-10-01', 'MORNING_FASTING', 105),
(1, '2026-10-05', 'AFTER_BREAKFAST', 140),
(1, '2026-10-10', 'AFTER_LUNCH', 150),

-- All four slots on October 15
(1, '2026-10-15', 'MORNING_FASTING', 110),
(1, '2026-10-15', 'AFTER_BREAKFAST', 145),
(1, '2026-10-15', 'AFTER_LUNCH', 162),
(1, '2026-10-15', 'AFTER_DINNER', 138),

-- Readings after selected date
(1, '2026-10-16', 'MORNING_FASTING', 180),
(1, '2026-10-20', 'AFTER_BREAKFAST', 155),
(1, '2026-10-25', 'AFTER_LUNCH', 170),
(1, '2026-10-31', 'AFTER_DINNER', 125),

-- November readings
(1, '2026-11-01', 'MORNING_FASTING', 115),
(1, '2026-11-01', 'AFTER_BREAKFAST', 148),
(1, '2026-11-01', 'AFTER_LUNCH', 165),
(1, '2026-11-01', 'AFTER_DINNER', 142)

ON CONFLICT (user_id, reading_date, slot)
DO NOTHING;