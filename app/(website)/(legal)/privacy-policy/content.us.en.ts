import type { PolicyDoc } from './types';

// The policy shown on the US version of receipters.com, where Receipters LLC is the company.
// The Africa version (Receipters Technologies Limited, Kenya) is in content.{en,sw,fr,es,de}.ts.
export const usEn: PolicyDoc = {
  title: 'Privacy Policy',
  effective: 'Effective date: 3 December 2026',
  intro:
    'This policy explains what personal information Receipters LLC collects through the US version of receipters.com and our US services, why, who we share it with, how long we keep it and the choices and rights you have.',
  sections: [
    {
      id: 'who',
      title: '1. Who we are',
      blocks: [
        {
          p: 'Receipters LLC ("Receipters", "we") is a US company at 355 Ridgewood Ave, Suite 1, Newark, NJ 07112. In the United States we offer StateProof, a sales tax and receipts service for online sellers, and Receipters accounts for keeping digital receipts.',
        },
        {
          p: 'StateProof has its own privacy notice at getstateproof.com, which covers the StateProof website, waitlist and app. Visitors outside the United States see the Africa version of this site, run by our affiliate Receipters Technologies Limited in Kenya, which has its own privacy policy.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. What we collect, and from whom',
      blocks: [
        {
          list: [
            'Website visitors: IP address, approximate location from the IP address (country and region), browser and device details, pages visited, the site version and language you chose, and your cookie choices. See our Cookie Policy.',
            'Receipters account holders: name, email address, phone number, sign-in details (passwords are stored only as salted hashes, and sign-in uses one-time passcodes), the receipts you keep with their merchant, items, amounts, taxes and payment method, receipt photos and PDFs, and your messages to support.',
            'People who contact us or request a demo: name, email address, phone number, company, role, the product you are interested in, your message and our replies.',
            'People who chat with us on WhatsApp: your phone number, name and messages, handled by WhatsApp under its own privacy policy.',
            'Job applicants: contact details, CV, work history, references, salary expectations and interview notes.',
            'Contacts at suppliers and partners: name, job title, company, work email and phone.',
          ],
        },
        {
          p: 'We do not collect Social Security numbers, precise geolocation, biometric data, or information about health, race, religion or sexual orientation through the US site.',
        },
      ],
    },
    {
      id: 'use',
      title: '3. How we use it',
      blocks: [
        {
          list: [
            'To provide and support your account and our services, and to answer your questions and demo requests.',
            'To keep our systems secure, prevent fraud and abuse, and fix problems.',
            'To improve our website and services.',
            'To send product updates and newsletters if you ask for them. Every marketing email has an unsubscribe link.',
            'To meet legal, tax and accounting obligations, and to respond to lawful requests.',
          ],
        },
      ],
    },
    {
      id: 'share',
      title: '4. Who we share it with',
      blocks: [
        { p: 'We do not sell your personal information, and we do not share it for cross-context behavioral (targeted) advertising. We share it only with:' },
        {
          list: [
            'Service providers that run our systems for us under contract: Amazon Web Services (hosting), Google Cloud and Firebase (databases), Resend (email delivery) and GitHub (source code).',
            'Our affiliate Receipters Technologies Limited in Kenya, which provides engineering and customer support for our services under the same protections as this policy.',
            'WhatsApp (Meta), only if you choose to chat with us there.',
            'Courts, regulators or law enforcement where the law requires it.',
            'A buyer of our business, if Receipters is merged or sold, under the same protections as this policy.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '5. Where your information is stored',
      blocks: [
        {
          p: 'Your information is stored with our providers in the United States and in Ireland (Amazon Web Services, eu-west-1), and may be accessed from Kenya by our affiliate for support and engineering. Wherever it is handled, it is protected as this policy describes.',
        },
      ],
    },
    {
      id: 'cookies',
      title: '6. Cookies and your choices',
      blocks: [
        {
          p: 'We use cookies that the site needs to work, and, only if you agree, cookies that remember your preferences and load the WhatsApp chat button. We do not use advertising or tracking cookies. You can change your choice at any time with "Cookie settings" at the bottom of every page. Our Cookie Policy lists each cookie.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. How we protect it',
      blocks: [
        {
          p: 'Information is encrypted in transit (HTTPS) and at rest. Passwords are stored only as salted hashes. Accounts are locked after repeated wrong passwords, sessions expire, and sign-in uses one-time passcodes. Access to our systems is limited to named people, and every code change is reviewed before release.',
        },
        {
          p: 'If a security breach affects your personal information, we will notify you and the authorities as the law of your state requires.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. How long we keep it',
      blocks: [
        {
          list: [
            'Account and receipt data: while your account is open. When you delete your account, we delete it, except records the law requires us to keep.',
            'Enquiries, demo requests and support messages: for as long as we need them to help you, and then for a reasonable period for our records.',
            'Marketing lists: until you unsubscribe.',
            'Job applications: until the role is filled and any questions about the decision are settled, unless you join us or ask us to keep your details for future roles.',
            'Tax and accounting records: for as long as US tax law requires, generally seven years.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Your privacy rights',
      blocks: [
        {
          p: 'Wherever you live in the United States, you can ask us to:',
        },
        {
          list: [
            'tell you what personal information we hold about you and give you a copy, in a portable format;',
            'correct information that is wrong;',
            'delete your personal information, except what the law requires us to keep;',
            'stop sending you marketing emails.',
          ],
        },
        {
          p: 'Residents of states with privacy laws, such as California, New Jersey, Colorado, Connecticut, Virginia and Texas, may also have the right to opt out of the sale of personal information, targeted advertising and profiling. We do none of these.',
        },
        {
          p: 'To make a request, email support@receipters.com, or delete your account yourself from the Delete account page. We will confirm your identity using the email address on your account and answer within 45 days. You can use an authorized agent; we will ask for proof that you authorized them. If we decline your request, you can appeal by replying to our answer, and we will respond to the appeal within 45 days. If you are unhappy with the outcome, you can contact your state attorney general.',
        },
        { p: 'We will not treat you differently for using any of these rights.' },
      ],
    },
    {
      id: 'children',
      title: '10. Children',
      blocks: [
        {
          p: 'Our services are for adults and businesses, not for children. We do not knowingly collect personal information from anyone under 13. If you think we have a child’s information, email info@receipters.com and we will delete it.',
        },
      ],
    },
    {
      id: 'changes',
      title: '11. Changes to this policy',
      blocks: [
        {
          p: 'We will update this page and its effective date when our practices change. If a change is significant, we will also tell account holders by email or in the app.',
        },
      ],
    },
    {
      id: 'contact',
      title: '12. Contact us',
      blocks: [
        {
          list: [
            'Receipters LLC, 355 Ridgewood Ave, Suite 1, Newark, NJ 07112, USA',
            'Privacy requests: support@receipters.com',
            'General enquiries: info@receipters.com, +1 (720) 930-2570',
          ],
        },
      ],
    },
  ],
};
