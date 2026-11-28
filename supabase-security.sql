-- Compatible entry point for the Supabase security migration.
-- Use: supabase db push
-- Never run the migration as an anonymous or publishable-key request.

\i supabase/migrations/20261031_harden_portfolio.sql
