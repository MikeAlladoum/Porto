BEGIN;

DO $$
DECLARE
  table_name text;
  public_read text;
  admin_insert text;
  admin_update text;
  admin_delete text;
BEGIN
  FOREACH table_name IN ARRAY ARRAY['projects', 'certifications', 'education', 'cvs', 'testimonials', 'analytics'] LOOP
    IF to_regclass(format('public.%I', table_name)) IS NOT NULL THEN
      public_read := table_name || '_public_read';
      admin_insert := table_name || '_admin_insert';
      admin_update := table_name || '_admin_update';
      admin_delete := table_name || '_admin_delete';

      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', table_name);
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', public_read, table_name);
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', admin_insert, table_name);
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', admin_update, table_name);
      EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', admin_delete, table_name);

      EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (true)', public_read, table_name);
      EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK ((auth.jwt()->>''email'') IN (''mikealladoum@gmail.com'', ''damlegend48@gmail.com''))', admin_insert, table_name);
      EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING ((auth.jwt()->>''email'') IN (''mikealladoum@gmail.com'', ''damlegend48@gmail.com'')) WITH CHECK ((auth.jwt()->>''email'') IN (''mikealladoum@gmail.com'', ''damlegend48@gmail.com''))', admin_update, table_name);
      EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING ((auth.jwt()->>''email'') IN (''mikealladoum@gmail.com'', ''damlegend48@gmail.com''))', admin_delete, table_name);
    END IF;
  END LOOP;
END $$;

DO $$
BEGIN
  IF to_regclass('public.messages') IS NOT NULL THEN
    ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
    DROP POLICY IF EXISTS messages_public_insert ON public.messages;
  END IF;
END $$;

COMMIT;
