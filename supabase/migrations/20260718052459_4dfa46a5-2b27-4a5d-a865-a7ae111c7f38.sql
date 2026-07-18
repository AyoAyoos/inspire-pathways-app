
CREATE POLICY "Public read hero-slides" ON storage.objects FOR SELECT USING (bucket_id = 'hero-slides');
CREATE POLICY "Anyone can upload hero-slides" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'hero-slides');
CREATE POLICY "Anyone can update hero-slides" ON storage.objects FOR UPDATE USING (bucket_id = 'hero-slides');
CREATE POLICY "Anyone can delete hero-slides" ON storage.objects FOR DELETE USING (bucket_id = 'hero-slides');
