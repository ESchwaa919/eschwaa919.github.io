import { Card, CardContent } from "@/components/ui/card";
import SEOHead from "@/components/SEOHead";

const Privacy = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <SEOHead
        title="Privacy Policy"
        description="Privacy policy for theaiexpert.ai: no tracking, no data selling, and exactly which services handle the information you send us."
        canonicalUrl="/privacy"
      />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-heading mb-6">
            <span className="text-primary glow-green">PRIVACY POLICY</span>
          </h1>

          <p className="text-muted-foreground mb-8">
            Last updated: December 13, 2026
          </p>

          <Card className="bg-card border-2 border-border shadow-cyber mb-8">
            <CardContent className="p-8 space-y-6">
              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">Who we are</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This site is run by The AI Expert (theaiexpert.ai), which decides how your information is used. Questions or requests:{" "}
                  <a href="mailto:erik@theaiexpert.ai" className="text-primary hover:underline">
                    erik@theaiexpert.ai
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">No tracking</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We don't use analytics, advertising or tracking cookies, and we never sell or rent your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">What we collect, and why</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Only what you choose to send us: your name, email and message when you use the contact form; your name and email (and company, for the ROI calculator) when you request a download; your details and your assessment scores when you ask for your assessment results; and whatever you write in an email or a booking. We use it to reply, to send what you asked for, and to arrange and deliver work you've requested. That is our legal basis: our legitimate interest in answering you, or taking steps toward a contract you've asked about.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">Who else handles it</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Five services help run the site. EmailJS delivers contact messages, download requests and assessment results to our inbox. Calendly handles bookings under its own privacy policy. Google Fonts serves the site's typefaces and jsDelivr serves some of its scripts; both see your IP address. GitHub Pages hosts the site and keeps standard server logs. Nobody else receives your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">In your browser</h2>
                <p className="text-muted-foreground leading-relaxed">
                  After you request a download, your name and email are kept in your browser for up to 48 hours so you don't have to type them again. If you download something else in that time, they're sent to us with that request. After 48 hours they're no longer used, and the site deletes them the next time you visit; you can also clear them yourself by clearing your site data. The assessment keeps your answers in your browser until you ask for your results; your scores are then sent to us with your details.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">How long we keep it</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We keep enquiries and correspondence while we're in touch and for up to two years after, unless you ask us to delete them sooner or we have to keep records for longer by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading text-primary mb-4">Your rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You can ask to see, correct or delete your information, or object to how we use it, by emailing{" "}
                  <a href="mailto:erik@theaiexpert.ai" className="text-primary hover:underline">
                    erik@theaiexpert.ai
                  </a>
                  . If you're unhappy with our answer, you can complain to the Information Commissioner's Office (ico.org.uk).
                </p>
              </section>
            </CardContent>
          </Card>

          <p className="text-center text-muted-foreground italic">
            "We don't track. Just helpful AI — no gimmicks."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
