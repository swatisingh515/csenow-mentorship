-- ══════════════════════════════════════════════════════════════
-- CSENow — seed the 4 default programs (run after schema.sql).
-- Idempotent-ish: only inserts if the programs table is empty.
-- ══════════════════════════════════════════════════════════════

insert into public.programs (name, dur, price, orig_price, tagline, cat, badge, feats)
select * from (values
  (
    'UPSC GS Mentorship Program', '6 Months', 9999, 14999,
    'Complete Prelims + Mains strategy with personal guidance', 'mains', '🔥 Bestseller',
    array[
      '6-month custom study plan (built Day 1)',
      'Weekly answer writing — 4 answers/week with audio feedback',
      'Personal mentoring — bi-weekly 1-on-1 calls (60 min)',
      'Current affairs discussion sessions every week',
      'Mock tests — 15 Prelims + 5 Mains FLTs',
      'WhatsApp/Telegram doubt clearing (6hr SLA)',
      'Monthly performance review PDF'
    ]
  ),
  (
    'Complete UPSC Package', '18 Months', 17999, 24999,
    '18-month integrated mentorship — Pre + Mains + Interview', 'complete', '⭐ Premium',
    array[
      'Everything in GS Mentorship PLUS:',
      'Weekly 1-on-1 calls (not bi-weekly)',
      'All GS + Essay workshop + Ethics case studies',
      'Prelims: 20 NCERT + 50 Sectional + 10 FLTs',
      'Mains: 40 Sectional Tests + 12 FLTs',
      'Interview prep — 3 mock sessions + DAF analysis',
      'Map sessions (India & World) + PYQ analysis',
      '10% Early Bird Discount available'
    ]
  ),
  (
    'Prelims Booster', '3 Months', 4999, 7499,
    'Focused 3-month Prelims accelerator with test series', 'prelims', '🌱 Starter',
    array[
      '3-month custom Prelims plan',
      'Bi-weekly 1-on-1 sessions (45 min)',
      '30 chapter tests + 5 full-length mocks',
      'Daily current affairs PDF (The Hindu + PIB)',
      'Art of Educated Guessing session',
      'WhatsApp doubt clearing support'
    ]
  ),
  (
    'Interview Masterclass', '1 Month', 3999, null,
    '4-week interview prep for Mains-qualified aspirants', 'interview', '',
    array[
      'Complete DAF analysis',
      '3 full mock interview sessions (recorded + feedback)',
      'Personality development & board simulation',
      'Current affairs deep-dive for interview',
      'Home state awareness + optional subject Q&A'
    ]
  )
) as v(name, dur, price, orig_price, tagline, cat, badge, feats)
where not exists (select 1 from public.programs);
