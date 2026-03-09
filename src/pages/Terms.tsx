import Layout from "@/components/Layout";

const sections = [
  { title: "1. Introduction", content: `These Terms and Conditions ("Terms", "Agreement") govern your use of the STIF platform and associated services operated by GREENURBS INNOVATION LTD ("we", "us", "our", "STIF"), a private limited company registered in England and Wales under company number 14451676 with registered office at C/O The Accountancy Partnership Suite 5, 5th Floor, City Reach, Greenwich View Place, London, England, E14 9NN.\n\nBy accessing or using the STIF platform (the "Service"), you agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use our Service.` },
  { title: "2. Definitions", content: `• "Account" means the unique account created for you to access our Service.\n• "Business User" means an organisation subscribing to use STIF tools and frameworks.\n• "ESG Champion" means a sustainability professional contributing expertise to validate and refine STIF frameworks.\n• "Content" means text, images, data, information, or other materials uploaded, posted, or generated through the Service.\n• "Subscription" means the purchased right to access specific features or services for a defined period.` },
  { title: "3. Eligibility and Account Registration", content: `You must be at least 18 years old and capable of forming a binding contract under applicable law to use the Service. By registering, you represent and warrant that you meet these requirements.\n\nTo access certain features, you must create an Account by providing accurate, current, and complete information. You are responsible for maintaining the confidentiality of your Account credentials, all activities that occur under your Account, and notifying us immediately of any unauthorised access or security breach.` },
  { title: "4. Services and Licence", content: `STIF provides a software-as-a-service platform offering ESG assessment tools, frameworks, guidance, and community features designed for small and mid-sized businesses and sustainability professionals.\n\nSubject to your compliance with these Terms and payment of applicable fees, we grant you a limited, non-exclusive, non-transferable, revocable licence to access and use the Service for your internal business purposes only.\n\nYou agree not to copy, modify, or create derivative works of the Service; reverse engineer, decompile, or disassemble any part; rent, lease, lend, sell, sublicence, or transfer your rights; use the Service for any unlawful purpose; remove proprietary notices; use automated systems without permission; or interfere with the Service.` },
  { title: "5. Subscription and Payment", content: `We offer various subscription plans with different features, pricing, and billing cycles. All fees are stated in GBP (£) and are exclusive of VAT unless otherwise indicated. Payment is due in advance for each billing period. All fees are non-refundable except as required by law.\n\nWe may offer free trials. At the end of the trial period, your subscription will automatically convert to a paid plan unless you cancel before the trial ends. We reserve the right to change our fees upon 30 days' notice.` },
  { title: "6. User Content and Conduct", content: `You retain ownership of all Content you upload or create through the Service. By uploading Content, you grant us a worldwide, non-exclusive, royalty-free licence to use, store, reproduce, and display your Content solely to provide and improve the Service.\n\nYou agree not to use the Service to upload viruses or malware, harass other users, impersonate any person, collect personal information without consent, post misleading content, or violate any applicable laws.` },
  { title: "7. ESG Champion Contributions", content: `ESG Champions who contribute to framework validation grant STIF a perpetual, irrevocable, worldwide, royalty-free licence to use, reproduce, modify, and incorporate their contributions. Contributors may receive attribution based on their level of participation. Nothing in these Terms creates an employment relationship.` },
  { title: "8. Intellectual Property Rights", content: `The Service, including all software, frameworks, content, trademarks, logos, and materials is owned by or licenced to GREENURBS INNOVATION LTD and is protected by copyright, trademark, and other intellectual property laws. If you provide feedback, you grant us the right to use such feedback without any obligation to you.` },
  { title: "9. Data Protection and Privacy", content: `Our collection, use, and processing of personal data is governed by our Privacy Policy, which forms part of these Terms. We implement reasonable technical and organisational measures to protect your data.` },
  { title: "10. Service Availability and Support", content: `While we strive to provide continuous access, we do not guarantee that the Service will be uninterrupted, timely, secure, or error-free. We reserve the right to modify, suspend, or discontinue any part of the Service at any time with reasonable notice.` },
  { title: "11. Warranties and Disclaimers", content: `We warrant that the Service will perform substantially in accordance with our published documentation under normal use. TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND.` },
  { title: "12. Limitation of Liability", content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL GREENURBS INNOVATION LTD BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS PRECEDING THE EVENT, OR £100, WHICHEVER IS GREATER.` },
  { title: "13. Indemnification", content: `You agree to indemnify, defend, and hold harmless GREENURBS INNOVATION LTD from any claims arising out of your use of the Service, your violation of these Terms, or your Content.` },
  { title: "14. Term and Termination", content: `These Terms commence when you first access the Service and continue until terminated. You may terminate your Account at any time. We may suspend or terminate your Account immediately if you breach these Terms. Upon termination, your right to access the Service immediately ceases.` },
  { title: "15. Dispute Resolution", content: `These Terms shall be governed by the laws of England and Wales. The courts of England and Wales shall have exclusive jurisdiction. Before initiating formal proceedings, we encourage you to contact us at legal@stif.io to seek an informal resolution.` },
  { title: "16. General Provisions", content: `These Terms constitute the entire agreement between you and STIF. We may update these Terms from time to time with 30 days' notice. If any provision is found invalid, the remaining provisions will remain in full force.` },
  { title: "17. Contact Information", content: `GREENURBS INNOVATION LTD (trading as STIF)\nC/O The Accountancy Partnership Suite 5\n5th Floor, City Reach\nGreenwich View Place\nLondon, England, E14 9NN\nEmail: info@stiforum.org\nWebsite: https://www.stif.org` },
];

const Terms = () => (
  <Layout>
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm text-muted-foreground mb-4">Support / <strong>Terms & Conditions</strong></p>
      <h1 className="text-4xl font-bold text-foreground mb-2">STIF Terms & Conditions</h1>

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

export default Terms;
