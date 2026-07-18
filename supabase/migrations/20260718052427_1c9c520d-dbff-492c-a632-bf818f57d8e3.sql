
CREATE TABLE public.hero_slides (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  highlighted_text TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  background_image_url TEXT NOT NULL DEFAULT '',
  foreground_image_url TEXT NOT NULL DEFAULT '',
  badge_text TEXT NOT NULL DEFAULT 'Trading Academy',
  primary_button_text TEXT NOT NULL DEFAULT 'Get Started',
  primary_button_url TEXT NOT NULL DEFAULT '/',
  secondary_button_text TEXT NOT NULL DEFAULT 'Learn More',
  secondary_button_url TEXT NOT NULL DEFAULT '/about',
  stat1_value TEXT NOT NULL DEFAULT '',
  stat1_label TEXT NOT NULL DEFAULT '',
  stat2_value TEXT NOT NULL DEFAULT '',
  stat2_label TEXT NOT NULL DEFAULT '',
  stat3_value TEXT NOT NULL DEFAULT '',
  stat3_label TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.hero_slides TO anon, authenticated;
GRANT ALL ON public.hero_slides TO service_role;

ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active hero slides"
  ON public.hero_slides FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert hero slides"
  ON public.hero_slides FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update hero slides"
  ON public.hero_slides FOR UPDATE
  USING (true) WITH CHECK (true);

CREATE POLICY "Anyone can delete hero slides"
  ON public.hero_slides FOR DELETE
  USING (true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER hero_slides_updated_at
  BEFORE UPDATE ON public.hero_slides
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX hero_slides_order_idx ON public.hero_slides (display_order);

INSERT INTO public.hero_slides
  (title, highlighted_text, description, background_image_url, foreground_image_url,
   badge_text, primary_button_text, primary_button_url, secondary_button_text, secondary_button_url,
   stat1_value, stat1_label, stat2_value, stat2_label, stat3_value, stat3_label,
   display_order, is_active)
VALUES
  ('Master The Markets With Expert', 'Mentorship',
   'Learn proven trading strategies from industry veterans and transform your financial future with disciplined, data-driven decisions.',
   'https://images.unsplash.com/photo-1642790551116-18e150f248e5?auto=format&fit=crop&w=1920&q=80',
   '',
   'Trading Academy', 'Start Learning', '/training', 'Meet the Mentor', '/about',
   '15K+', 'Students', '92%', 'Success Rate', '20Y', 'Experience',
   1, true),
  ('Elite Trading Consultancy For Serious', 'Investors',
   'One-on-one guidance, live trading rooms, and portfolio reviews tailored to help you scale from beginner to full-time trader.',
   'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1920&q=80',
   '',
   'Premium Consultancy', 'Book Consultation', '/services', 'Meet the Mentor', '/about',
   '15K+', 'Students', '92%', 'Success Rate', '20Y', 'Experience',
   2, true),
  ('Institutional-Grade Strategies.', 'Simplified.',
   'Access advanced technical setups, risk models and psychology frameworks used by professional trading desks.',
   'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1920&q=80',
   '',
   'Pro Strategies', 'Explore Courses', '/training', 'Meet the Mentor', '/about',
   '15K+', 'Students', '92%', 'Success Rate', '20Y', 'Experience',
   3, true);
