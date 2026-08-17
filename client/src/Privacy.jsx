const sections = [
  [
    "Information we collect",
    "We may collect your name, phone number, email address, city, property preferences, budget and any details you voluntarily provide through enquiry forms, calls, email or WhatsApp.",
  ],
  [
    "How we use your information",
    "We use this information to respond to property enquiries, share relevant availability and project information, arrange site visits, improve our service and comply with applicable legal requirements.",
  ],
  [
    "Communication consent",
    "When you submit an enquiry, you consent to being contacted about your request through phone, SMS, email or WhatsApp. You may ask us to stop promotional communication at any time.",
  ],
  [
    "Cookies and analytics",
    "Our website may use cookies and similar technologies to remember preferences, understand website usage and improve performance. You can manage cookies through your browser settings.",
  ],
  [
    "Third-party services",
    "The website may link to maps, messaging platforms, project websites or other third-party services. Those services process information according to their own privacy policies.",
  ],
  [
    "Data retention and security",
    "We retain personal information only as long as reasonably necessary for the purposes described here. We use appropriate safeguards, though no method of internet transmission can be guaranteed completely secure.",
  ],
  [
    "Your choices",
    "You may request access to, correction of or deletion of your personal information, subject to applicable requirements. You may also withdraw consent for future marketing communication.",
  ],
  [
    "Updates to this policy",
    "We may update this policy when our practices or legal obligations change. The current version will always be published on this page.",
  ],
];

export default function Privacy() {
  return (
    <main className="bg-slate-50 pt-20">
      <section className="bg-[#10233f] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <p className="eyebrow text-[#60A5FA]">Legal</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            Privacy policy
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            How Commercial Connect collects, uses and protects information
            shared through this website.
          </p>
          <p className="mt-5 text-sm text-slate-500">Last updated: July 2026</p>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-10">
            <p className="leading-8 text-slate-600">
              We respect your privacy and aim to handle personal information
              responsibly and transparently. This policy applies when you browse
              our website, submit an enquiry or communicate with our property
              advisory team.
            </p>
            <div className="mt-10 divide-y divide-slate-100">
              {sections.map(([title, text]) => (
                <section key={title} className="py-7 first:pt-0">
                  <h2 className="text-xl font-bold text-slate-950">{title}</h2>
                  <p className="mt-3 leading-8 text-slate-600">{text}</p>
                </section>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-slate-50 p-6">
              <h2 className="font-bold">Questions or privacy requests</h2>
              <p className="mt-2 leading-7 text-slate-600">
                Contact us at{" "}
                <a
                  href="mailto:hello@lucknowcommercial.in"
                  className="font-bold text-[#2563EB]"
                >
                  hello@lucknowcommercial.in
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+919919944551"
                  className="font-bold text-[#2563EB]"
                >
                  +91 99199 44551
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
