'use client';

import LegalLayout, { Section, P, List } from '@/components/legal/LegalLayout';

// Keep this page in step with what the code and hosting actually do: next.config.ts (headers),
// customHttp.yml, lib/console (sign-in), .github/workflows/zap-baseline.yml and the ODPC filing.

const sections = [
  { id: 'summary', title: 'At a glance' },
  { id: 'encryption', title: 'Encryption' },
  { id: 'accounts', title: 'Accounts and sign-in' },
  { id: 'browser', title: 'Protection in your browser' },
  { id: 'hosting', title: 'Where your data lives' },
  { id: 'access', title: 'Who can access systems' },
  { id: 'testing', title: 'Testing and changes' },
  { id: 'incidents', title: 'If something goes wrong' },
  { id: 'report', title: 'Report a security problem' },
  { id: 'scope', title: 'What this page does not claim' },
];

const link = 'font-semibold text-primary underline underline-offset-4';

export default function Page() {
  return (
    <LegalLayout
      title="Security"
      meta="Last updated: 3 December 2026"
      subtitle="How Receipters protects your receipts, accounts and personal data, and how to tell us about a security problem."
      sections={sections}
    >
      <Section id="summary" title="At a glance">
        <List
          items={[
            'Everything travels over HTTPS, and stored data is encrypted.',
            'Passwords are never stored in readable form, and sign-in uses one-time passcodes.',
            'Our websites load no advertising or tracking scripts.',
            'Every code change is reviewed before release, and both our websites are scanned with OWASP ZAP every week.',
            'If you find a weakness, write to support@receipters.com and we will work with you to fix it.',
          ]}
        />
      </Section>

      <Section id="encryption" title="Encryption">
        <P>
          Our websites, apps and APIs are served only over HTTPS (TLS). Browsers are told to always use an encrypted connection
          (HTTP Strict Transport Security), so your data cannot be read or changed on the way between your device and our servers.
        </P>
        <P>Stored data is encrypted at rest by our database and hosting providers.</P>
      </Section>

      <Section id="accounts" title="Accounts and sign-in">
        <List
          items={[
            'Passwords are hashed with scrypt and a unique random salt, so a leaked database would not reveal usable passwords. Admin console passwords must be at least 12 characters.',
            'Sign-in to Receipters accounts uses one-time passcodes, so a stolen password alone does not open your account.',
            'On our admin console, 5 wrong passwords lock the account for 15 minutes, and error messages never say whether an email address has an account.',
            'Sessions are kept in secure, HTTP-only cookies that scripts cannot read, and expire after 8 hours. Emailed password-setup links expire after 15 minutes and work only once.',
            'Forms send your details in the body of an encrypted request, never in the web address.',
          ]}
        />
      </Section>

      <Section id="browser" title="Protection in your browser">
        <P>Every page tells your browser to apply these protections:</P>
        <List
          items={[
            'Other websites cannot show our pages inside a frame, which blocks clickjacking.',
            'A Content Security Policy limits where pages may load code and send forms. getstateproof.com loads nothing from other sites at all.',
            'Files are only treated as the type we say they are, and pages cannot use your camera, microphone or location.',
            'Links to other sites do not reveal the full address of the page you came from.',
          ]}
        />
        <P>
          We use no advertising or tracking cookies. Optional cookies are set only if you agree; see the{' '}
          <a href="/cookie-policy" className={link}>
            Cookie Policy
          </a>
          .
        </P>
      </Section>

      <Section id="hosting" title="Where your data lives">
        <P>
          Our websites run on Amazon Web Services (AWS) in Ireland (eu-west-1), and our databases on Google Cloud (Firebase). These
          data centres have round-the-clock security staff, controlled entry, CCTV, fire suppression and backup power, and both
          providers hold independent certifications such as ISO 27001 and SOC 2.
        </P>
        <P>
          Email is sent through Resend from our verified domain, with DKIM and SPF records that make it harder for others to send
          email pretending to be us.
        </P>
      </Section>

      <Section id="access" title="Who can access systems">
        <List
          items={[
            'Only named people can sign in to our cloud consoles (AWS, Google Cloud and GitHub), and only allow-listed owner accounts can use our admin console.',
            'Product administrators are invited one by one by a signed-in owner.',
            'API keys and database credentials are kept as protected settings in our hosting, never in our code, and are replaced if they are ever exposed.',
          ]}
        />
      </Section>

      <Section id="testing" title="Testing and changes">
        <List
          items={[
            'Every change is made on its own branch and released through a reviewed pull request, after type checks, linting and a full build.',
            'GitHub secret scanning blocks any change that contains a password or key.',
            'Dependencies are pinned with a lockfile, and our automation uses pinned versions of the tools it runs.',
            'Every week, an OWASP ZAP scan checks receipters.com and getstateproof.com for missing protections and common weaknesses, and we fix what it finds.',
          ]}
        />
      </Section>

      <Section id="incidents" title="If something goes wrong">
        <P>
          Security incidents go straight to our Data Protection Officer, who contains and investigates them and keeps a record. If
          personal data is affected, we tell the people concerned without undue delay and notify the regulators the law requires:
          in Kenya, the Office of the Data Protection Commissioner within 72 hours; in the United States, as each state&apos;s law
          requires.
        </P>
      </Section>

      <Section id="report" title="Report a security problem">
        <P>
          If you think you have found a security weakness in Receipters, StateProof or any of our products, please write to{' '}
          <a href="mailto:support@receipters.com?subject=Security%20report" className={link}>
            support@receipters.com
          </a>{' '}
          with &ldquo;Security report&rdquo; in the subject. Tell us what you found, where, and how to reproduce it.
        </P>
        <P>When you test, please:</P>
        <List
          items={[
            'use only your own accounts and data, and stop as soon as you reach anyone else’s;',
            'not run denial-of-service attacks, spam our forms, or use automated attack tools against our live sites;',
            'give us reasonable time to fix the problem before you tell anyone else.',
          ]}
        />
        <P>
          We aim to reply within 3 working days, keep you updated while we fix it, and credit you if you wish. We will not take
          legal action against anyone who reports a problem in good faith and follows these rules. We do not currently run a paid bug
          bounty.
        </P>
      </Section>

      <Section id="scope" title="What this page does not claim">
        <P>
          The certifications above belong to our hosting providers, not to Receipters. Receipters itself is not yet independently
          certified (for example, to ISO 27001 or SOC 2). No system is perfectly secure; this page describes the measures we take.
        </P>
      </Section>
    </LegalLayout>
  );
}
