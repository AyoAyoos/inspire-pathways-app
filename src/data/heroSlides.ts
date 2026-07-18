export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
  isActive: boolean;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    title: "Master The Markets With Expert Mentorship",
    subtitle:
      "Learn proven trading strategies from industry veterans and transform your financial future with disciplined, data-driven decisions.",
    imageUrl:
      "https://images.unsplash.com/photo-1642790551116-18e150f248e5?auto=format&fit=crop&w=1920&q=80",
    buttonText: "Start Learning",
    buttonUrl: "/training",
    isActive: true,
  },
  {
    id: "2",
    title: "Elite Trading Consultancy For Serious Investors",
    subtitle:
      "One-on-one guidance, live trading rooms, and portfolio reviews tailored to help you scale from beginner to full-time trader.",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1920&q=80",
    buttonText: "Book Consultation",
    buttonUrl: "/services",
    isActive: true,
  },
  {
    id: "3",
    title: "Institutional-Grade Strategies. Simplified.",
    subtitle:
      "Access advanced technical setups, risk models and psychology frameworks used by professional trading desks.",
    imageUrl:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1920&q=80",
    buttonText: "Explore Courses",
    buttonUrl: "/training",
    isActive: true,
  },
];
