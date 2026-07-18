import { Link } from "@tanstack/react-router";
import { TrendingUp, Instagram, Twitter, Linkedin, Youtube, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <TrendingUp className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold text-foreground">
                Expert<span className="text-primary">Action</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
              ExpertAction® Share Market Trading Academy — Price Action.
              Precision Execution. From Beginner to Market Expert.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary">Services</Link></li>
              <li><Link to="/training" className="hover:text-primary">Training</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Office No 23, 3rd Floor, B Wing, City Vista Downtown,
                  Fountain Road, Kharadi, Pune - 411014
                </span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <a href="tel:8237220005" className="hover:text-primary">
                  8237220005
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-12 pt-8 border-t border-border">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            Disclaimer
          </h4>
          <div className="space-y-4 text-xs text-muted-foreground leading-relaxed max-w-5xl">
            <p>
              <strong className="text-foreground">Disclaimer:</strong>{" "}
              ExpertAction® provides educational content for learning purposes
              only. It does not offer guaranteed returns, portfolio management,
              or investment advisory services. All trading and investment
              decisions should be made at your own discretion after considering
              your financial objectives and risk profile.
            </p>
            <p lang="mr">
              हे पुस्तक केवळ शैक्षणिक व माहितीपर उद्देशासाठी लिहिलेले आहे. लेखक
              Securities and Exchange Board of India (SEBI) कडे नोंदणीकृत
              Investment Adviser (RIA) किंवा Research Analyst (RA) नाहीत आणि
              या पुस्तकाद्वारे कोणताही गुंतवणूक सल्ला, खरेदी-विक्रीची शिफारस,
              ट्रेडिंग टिप्स किंवा नफा हमी दिली जात नाही. या पुस्तकातील कोणतीही
              माहिती ही शेअर्स, डेरिव्हेटिव्ह्ज, म्युच्युअल फंड किंवा इतर
              कोणत्याही आर्थिक साधनांमध्ये गुंतवणूक करण्यासाठी ऑफर, सल्ला
              किंवा आमंत्रण म्हणून समजू नये. या पुस्तकात दिलेली उदाहरणे, केस
              स्टडीज किंवा स्पष्टीकरणे ही फक्त शैक्षणिक समज वाढवण्यासाठी असून
              भविष्यातील नफ्याची कोणतीही हमी किंवा आश्वासन देत नाहीत. कोणतीही
              गुंतवणूक करण्यापूर्वी वाचकांनी SEBI नोंदणीकृत Investment Adviser
              यांचा सल्ला घ्यावा. या पुस्तकातील माहितीचा वापर करून झालेल्या
              कोणत्याही आर्थिक तोटा, जोखीम किंवा परिणामांसाठी लेखक किंवा
              प्रकाशक जबाबदार राहणार नाहीत. या पुस्तकाची खरेदी म्हणजे कोणतीही
              गुंतवणूक सल्ला सेवा घेतल्याचे मानले जाणार नाही.
            </p>
            <p>
              This website provides educational content only and does NOT
              constitute investment advice, financial recommendation, or
              endorsement of specific securities. No guaranteed returns are
              promised or implied. Trading in financial markets involves risk,
              and you are advised to seek guidance from SEBI-registered
              professionals before making investment decisions.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ExpertAction® Share Market Trading Academy. All rights reserved.</p>
          <p>Educational content only. Trading involves risk.</p>
        </div>
      </div>
    </footer>
  );
}
