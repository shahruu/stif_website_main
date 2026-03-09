import Layout from "@/components/Layout";

const sections = [
  { title: "1. Introduction", content: `GREENURBS INNOVATION LTD (trading as "STIF", "we", "us", "our") is committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services.\n\nThis Privacy Policy applies to all users of the STIF platform, including Business Users, ESG Champions, and website visitors.\n\nData Controller:\nGREENURBS INNOVATION LTD\nCompany Number: 14451676\nRegistered Office: C/O The Accountancy Partnership Suite 5, 5th Floor, City Reach, Greenwich View Place, London, England, E14 9NN` },
  { title: "2. Legal Basis for Processing", content: `We process personal data in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. Our legal bases include:\n\n• Contract performance: Processing necessary to perform our contract with you\n• Legitimate interests: Processing necessary for our legitimate business interests\n• Consent: Where you have given specific consent for processing\n• Legal obligation: Processing necessary to comply with legal requirements` },
  { title: "3. Information We Collect", content: `Information You Provide Directly:\n• Account Registration: Name, email address, job title, company name, contact details\n• Profile Information: Professional background, areas of expertise\n• Business Information: Company size, sector, sustainability goals, ESG data\n• Payment Information: Billing address, payment method details\n• Communications: Messages, feedback, support requests\n\nInformation Collected Automatically:\n• Usage Data: Pages visited, features used, time spent on platform\n• Device Data: IP address, browser type, operating system\n• Cookies and similar technologies (see our Cookie Policy)` },
  { title: "4. How We Use Your Information", content: `Service Provision: Creating and managing your Account, providing platform access, processing transactions, delivering support.\n\nService Improvement: Analysing usage patterns, developing new features, conducting research.\n\nCommunication: Sending administrative information, providing updates, marketing communications (with consent).\n\nLegal and Security: Enforcing our Terms, protecting against fraud, complying with legal obligations.` },
  { title: "5. How We Share Your Information", content: `We do not sell your personal data. We share your information only with:\n\n• Service Providers bound by data processing agreements\n• In business transfers (mergers, acquisitions)\n• When required by law\n• To protect our rights, property, or safety\n• With your explicit consent` },
  { title: "6. International Data Transfers", content: `Your data is primarily stored within the United Kingdom and EEA. If we transfer data outside the UK/EEA, we ensure appropriate safeguards such as Standard Contractual Clauses approved by the ICO.` },
  { title: "7. Data Retention", content: `• Account Data: Retained while active and for up to 6 months after closure\n• Financial Records: Retained for 7 years for UK tax requirements\n• Marketing Data: Retained until consent is withdrawn or 2 years of inactivity\n• Usage Analytics: Retained in aggregated, anonymised form indefinitely` },
  { title: "8. Data Security", content: `We implement appropriate technical and organisational measures including encryption, regular security assessments, access controls, employee training, and incident response procedures. No method of transmission is 100% secure.` },
  { title: "9. Your Rights Under UK GDPR", content: `You have the right to:\n\n• Access a copy of your personal data\n• Rectification of inaccurate data\n• Erasure ("Right to be Forgotten")\n• Restrict processing\n• Data portability\n• Object to processing\n• Withdraw consent\n• Lodge a complaint with the ICO\n\nTo exercise these rights, contact us at https://www.stif.org.` },
  { title: "10. Marketing Communications", content: `You can opt out of marketing communications at any time by clicking "unsubscribe" in any marketing email, updating your preferences, or contacting https://www.stif.org.` },
  { title: "11. Children's Privacy", content: `The STIF platform is not intended for individuals under 18. We do not knowingly collect personal data from children.` },
  { title: "12. Changes to This Privacy Policy", content: `We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy, sending email notification, and displaying a prominent notice.` },
  { title: "13. Contact Us", content: `Data Protection Officer\nGREENURBS INNOVATION LTD (trading as STIF)\nC/O The Accountancy Partnership Suite 5\n5th Floor, City Reach\nGreenwich View Place\nLondon, England, E14 9NN\nEmail: info@stiforum.org\nWebsite: https://www.stif.org` },
];

const Privacy = () => (
  <Layout>
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm text-muted-foreground mb-4">Support / <strong>Privacy policy</strong></p>
      <h1 className="text-4xl font-bold text-foreground mb-2">STIF Privacy Policy</h1>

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

export default Privacy;
