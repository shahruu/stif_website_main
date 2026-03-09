import Layout from "@/components/Layout";

const sections = [
{ title: "1. Introduction", content: `This Cookie Policy explains how GREENURBS INNOVATION LTD (trading as "STIF", "we", "us", "our") uses cookies and similar tracking technologies on our website and platform at https://www.stif.org (the "Service").\n\nBy using the Service, you consent to the use of cookies in accordance with this Cookie Policy. If you do not agree to our use of cookies, you should adjust your browser settings or discontinue use of the Service.` },
  { title: "2. What Are Cookies?", content: `Cookies are small text files stored on your device when you visit a website. They allow the website to recognise your device and remember information about your visit, such as preferences and settings.\n\nCookies typically contain the name of the website, a unique identifier, an expiration date, and other relevant information.` },
  { title: "3. Why We Use Cookies", content: `We use cookies to:\n\n• Enable essential platform functionality\n• Remember your preferences and settings\n• Authenticate your Account and maintain security\n• Analyse how you use the Service and improve performance\n• Understand user behaviour and improve user experience\n• Deliver relevant content and personalised features` },
  { title: "4. Types of Cookies We Use", content: `Strictly Necessary Cookies: Essential for the Service to function. Includes authentication cookies, security cookies, and session cookies.\n\nFunctional Cookies: Enable enhanced functionality and personalisation such as remembering your preferences.\n\nAnalytics and Performance Cookies: Help us understand how visitors interact with the Service by collecting anonymous information.\n\nMarketing Cookies: Currently, we do not use third-party advertising cookies. If introduced in the future, we will update this policy and seek your consent.` },
  { title: "5. Third-Party Cookies", content: `Some cookies are placed by third-party services on our pages including Google Analytics, Stripe (payment processing), and customer support tools. We do not control these cookies.` },
  { title: "6. How Long Do Cookies Last?", content: `Session cookies are temporary and deleted when you close your browser. Persistent cookies remain on your device for a set period or until you manually delete them.` },
  { title: "7. Managing Your Cookie Preferences", content: `Cookie Consent Tool: When you first visit the Service, you will see a cookie banner allowing you to accept or reject non-essential cookies.\n\nBrowser Settings: You can control cookies through your browser settings. Most browsers allow you to view and delete cookies, block all or third-party cookies, and clear cookies on close.\n\nPlease note that blocking cookies may affect your ability to use certain features of the Service.` },
  { title: "8. Do Not Track (DNT) Signals", content: `Currently, our Service does not respond to DNT signals, but we are committed to providing you with meaningful choices about the data we collect.` },
  { title: "9. Changes to This Cookie Policy", content: `We may update this Cookie Policy from time to time. We will notify you of material changes by updating the "Last Updated" date, displaying a prominent notice, and requesting renewed consent where required.` },
  { title: "10. Contact Us", content: `GREENURBS INNOVATION LTD (trading as STIF)\nC/O The Accountancy Partnership Suite 5\n5th Floor, City Reach\nGreenwich View Place\nLondon, England, E14 9NN\nEmail: info@stiforum.org\nWebsite: https://www.stif.org` },
];

const Cookies = () => (
  <Layout>
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm text-muted-foreground mb-4">Support / <strong>Cookie Policy</strong></p>
      <h1 className="text-4xl font-bold text-foreground mb-2">STIF Cookie Policy</h1>

      <div className="space-y-10">
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-xl font-bold text-foreground mb-3">{s.title}</h2>
            <hr className="mb-4" />
            <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  </Layout>
);

export default Cookies;
