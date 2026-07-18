// Types + fallback content for the CMS-driven Hero Slider.
// Actual data is fetched from the `hero_slides` table in Lovable Cloud.

export type HeroSlide = {
  id: string;
  title: string;
  highlighted_text: string;
  description: string;
  background_image_url: string;
  foreground_image_url: string;
  badge_text: string;
  primary_button_text: string;
  primary_button_url: string;
  secondary_button_text: string;
  secondary_button_url: string;
  stat1_value: string;
  stat1_label: string;
  stat2_value: string;
  stat2_label: string;
  stat3_value: string;
  stat3_label: string;
  display_order: number;
  is_active: boolean;
};

// Rendered while the CMS loads, or if no slides exist yet.
export const fallbackHeroSlides: HeroSlide[] = [
  {
    id: "fallback-1",
    title: "Master The Markets With Expert",
    highlighted_text: "Mentorship",
    description:
      "Learn proven trading strategies from industry veterans and transform your financial future with disciplined, data-driven decisions.",
    background_image_url:
      "https://images.unsplash.com/photo-1642790551116-18e150f248e5?auto=format&fit=crop&w=1920&q=80",
    foreground_image_url: "",
    badge_text: "Trading Academy",
    primary_button_text: "Start Learning",
    primary_button_url: "/training",
    secondary_button_text: "Meet the Mentor",
    secondary_button_url: "/about",
    stat1_value: "15K+",
    stat1_label: "Students",
    stat2_value: "92%",
    stat2_label: "Success Rate",
    stat3_value: "20Y",
    stat3_label: "Experience",
    display_order: 1,
    is_active: true,
  },
];
