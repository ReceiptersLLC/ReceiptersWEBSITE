import type { PolicyDoc } from './types';

// Keep this in step with the registration filed with the Office of the Data Protection Commissioner (ODPC):
// the categories of people, the personal data, the sensitive data and the countries listed there.
export const en: PolicyDoc = {
  title: 'Privacy Policy',
  effective: 'Effective date: 30 November 2026',
  intro:
    'This policy explains what personal data Receipters Technologies Limited collects, why, who we share it with, how long we keep it and the rights you have under the Data Protection Act, 2019 of Kenya.',
  sections: [
    {
      id: 'who',
      title: '1. Who we are',
      blocks: [
        {
          p: 'Receipters Technologies Limited ("Receipters", "we") is a Kenyan company at Kifaru Building, Office 12, Mombasa Road, Nairobi. We make digital receipt, point-of-sale and payment products: the Receipters App, BodaPOS, LinearPOS, ChomaPOS, ChomaPOS Plus, NairoPOS, FursaPay and ShahidiBox.',
        },
        {
          p: 'We are the data controller for the personal data of our own users, customers, staff and contacts. When a merchant uses our products to issue receipts or run their till, the merchant decides how their customers’ and staff’s data is used, and we process it on the merchant’s behalf as a data processor.',
        },
        { p: 'Our Data Protection Officer is Gordon Odira, who can be reached at godira@receipters.com.' },
        {
          p: 'StateProof, our service for US online sellers at getstateproof.com, is run by Receipters LLC in the United States and has its own privacy notice.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Whose data we collect, and what',
      blocks: [
        { p: 'We collect only the data we need for each group of people below.' },
        {
          list: [
            'Receipters App users: name, email address, phone number, account and sign-in details (passwords are stored only as salted hashes), the receipts you receive or scan with their items, amounts, taxes, payment method and eTIMS details, receipt photos and PDFs, spending analytics, your KRA PIN if you add it, people you share receipts with, your location only if you allow it, device and usage data, and your messages to support.',
            'Customers of merchants who receive a digital receipt: phone number or email address used to send the receipt, your name if the merchant records it, your KRA PIN and business name if you ask for them on the receipt, what you bought and how you paid, and whether the receipt was delivered.',
            'Merchant owners, directors and authorised signatories: name, ID or passport number and a copy of the ID, date of birth, nationality, contact details, business registration, KRA PIN and eTIMS details, list of directors, business permit, outlets, bank or M-Pesa settlement details, billing records, and account and sign-in history.',
            'Merchant staff who use our tills and consoles: name, staff or user ID, role and outlet, phone number or email used to sign in, PIN or password (hashed), and the sales, refunds, shifts and changes made under your login.',
            'FursaPay payers and payees: name, ID number where identity checks require it, contact details, mobile money or bank details, card type and last four digits (full card numbers stay with the card processor), transaction details, and fraud and dispute records.',
            'Visitors to our website and apps: IP address, approximate location from the IP address, browser and device details, pages visited, and your cookie choices. See our Cookie Policy.',
            'People who contact us, request a demo or subscribe to our newsletter: name, contact details, role, business name, the product you are interested in, your message, and our replies.',
            'Job applicants: contact details, date of birth, gender, ID number, CV, certificates, employment history, referees, salary expectations, interview notes, and a certificate of good conduct for shortlisted candidates.',
            'Employees: identity, contact, KRA PIN, NSSF, SHA and Housing Levy details, contract, performance, leave and attendance records, pay and bank or M-Pesa details, sick notes and medical insurance records, marital status, and system access logs.',
            'Employees’ next of kin, dependants and beneficiaries: name, relationship, contact details, and for dependants covered by medical insurance or SHA, date of birth, gender and ID or birth certificate number.',
            'Interns, consultants and contractors: identity and contact details, KRA PIN, CV and certificates, contract, invoices, payment and withholding tax details, and system access logs.',
            'Contact persons at suppliers and partners: name, job title, company, work email and phone, and for sole-trader suppliers, KRA PIN, ID number and payment details.',
            'Visitors to our office: name, ID number, phone number, organisation, who you are visiting, times in and out, and CCTV images where the building has cameras.',
          ],
        },
      ],
    },
    {
      id: 'sensitive',
      title: '3. Sensitive personal data',
      blocks: [
        { p: 'We handle sensitive personal data only where the law or the job requires it, and only for these purposes:' },
        {
          list: [
            'Health: employees’ sick notes, fitness-for-work notes, medical insurance records and disability information, and disability information applicants choose to share, to manage sick leave and medical cover and to make reasonable adjustments.',
            'Family details and marital status: employees’ marital status and the names of spouses, children and other dependants, to record next of kin, enrol dependants in medical insurance and SHA, and record beneficiaries.',
            'Sex: gender only, for employees, applicants and dependants, as required for employment, NSSF, SHA, KRA and insurance records.',
            'Biometric sign-in: some phones and POS devices let you sign in with a fingerprint or your face. The check happens on the device. Receipters never receives or stores fingerprints or face templates.',
          ],
        },
        {
          p: 'We do not collect racial or ethnic origin, religious or philosophical beliefs, sexual orientation, genetic data or GPS location as sensitive data.',
        },
      ],
    },
    {
      id: 'use',
      title: '4. Why we use your data, and our legal basis',
      blocks: [
        {
          list: [
            'To provide our services under our contract with you: creating accounts, issuing and storing receipts, running tills, processing payments, settling funds, billing and support.',
            'To meet legal obligations: KRA eTIMS and tax records, anti-money laundering checks on payments, employment, NSSF, SHA and Housing Levy records, and requests from authorities.',
            'For our legitimate interests, balanced against your rights: keeping our systems secure, preventing fraud, improving our products and answering enquiries.',
            'With your consent: marketing emails and newsletters, optional location, and non-essential cookies. You can withdraw consent at any time.',
          ],
        },
        { p: 'We do not sell your personal data, and we do not make decisions about you based only on automated processing that have legal or similarly significant effects.' },
      ],
    },
    {
      id: 'share',
      title: '5. Who we share it with',
      blocks: [
        {
          list: [
            'Merchants: receipts and transaction details go to the merchant you bought from, and staff activity goes to the merchant you work for.',
            'Service providers that host or run our systems for us under data processing terms: Amazon Web Services (hosting), Google Cloud and Firebase (databases), Resend (email delivery) and GitHub (source code).',
            'WhatsApp (Meta): if you choose to chat with us on WhatsApp, your phone number, name and messages are handled by WhatsApp under its own privacy policy.',
            'Payment partners: mobile money operators, banks and card processors, to complete and settle payments.',
            'Authorities: the Kenya Revenue Authority for eTIMS, and courts, regulators or police where the law requires it.',
            'A buyer of our business, if Receipters is merged or sold, under the same protections as this policy.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '6. Transfers outside Kenya',
      blocks: [
        {
          p: 'Some of our providers store or process data outside Kenya: Amazon Web Services in Ireland, and Google Cloud, Resend and GitHub in the United States.',
        },
        {
          p: 'We transfer data only as the Data Protection Act, 2019 allows. Each provider is bound by data processing terms, holds recognised security certifications such as ISO 27001 and SOC 2, and encrypts data while it travels and while it is stored.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. How we protect it',
      blocks: [
        {
          p: 'Data is encrypted in transit (HTTPS) and at rest. Passwords are stored only as salted hashes. Accounts are locked after repeated wrong passwords, sessions expire, and sign-in uses one-time passcodes. Access to our systems is limited to named people, and every code change is reviewed before release.',
        },
        {
          p: 'If a breach puts your personal data at risk, we will notify the ODPC within 72 hours and tell you without undue delay, as the law requires.',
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
            'Tax, invoice and payment records: for as long as the Tax Procedures Act and payment regulations require, generally five years.',
            'Employee records: for as long as employment and tax laws require after employment ends.',
            'Job applications: until the role is filled and any questions about the decision are settled, unless you join us or ask us to keep your details for future roles.',
            'Enquiries and marketing lists: until you ask us to stop or no longer need our help.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Your rights',
      blocks: [
        { p: 'Under the Data Protection Act, 2019 you have the right to:' },
        {
          list: [
            'be told how your personal data is used;',
            'get a copy of your personal data;',
            'have wrong or incomplete data corrected;',
            'have your data deleted where we no longer have a reason to keep it;',
            'object to processing, including for marketing;',
            'receive your data in a common format and have it sent to another service;',
            'withdraw consent at any time.',
          ],
        },
        {
          p: 'Email support@receipters.com or our Data Protection Officer at godira@receipters.com. We aim to answer access requests within 7 days and correction or deletion requests within 14 days. You can delete your account yourself from the Delete account page.',
        },
        { p: 'If you are unhappy with how we handle your data, you can complain to the Office of the Data Protection Commissioner at www.odpc.go.ke.' },
      ],
    },
    {
      id: 'children',
      title: '10. Children',
      blocks: [
        {
          p: 'Our services are not meant for anyone under 18. We do not knowingly collect a child’s data without the consent of a parent or guardian. If you think we hold a child’s data, email info@receipters.com and we will delete it.',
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
            'Receipters Technologies Limited, Kifaru Building, Office 12, Mombasa Road, Nairobi, Kenya',
            'Data Protection Officer: Gordon Odira, godira@receipters.com',
            'General enquiries: info@receipters.com, +254 700 031512',
          ],
        },
      ],
    },
  ],
};
