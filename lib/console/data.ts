// Products shown in the owners console. Admin accounts start empty: there is no stored data yet.

export type AccountStatus = 'active' | 'paused' | 'deactivated' | 'invited';

export type AdminAccount = {
  id: string;
  product: string;
  name: string;
  email: string;
  businessId: string;
  role: 'Owner' | 'Admin';
  status: AccountStatus;
  /** Minutes since the admin last did anything; null if they never signed in. */
  lastActiveMinutes: number | null;
};

export type ActivityEvent = { id: string; product: string; text: string; minutesAgo: number };

export type ConsoleProduct = {
  slug: string;
  name: string;
  category: string;
  description: string;
  /** Path of the product's logo under /public; products without one show their initials. */
  logo?: string;
  /** Set when the product already has its own owners/admin console. The console links out to it. */
  externalConsoleUrl?: string;
};

export const consoleProducts: ConsoleProduct[] = [
  { slug: 'receipters-app', name: 'Receipters App', category: 'Receipts', description: 'Merchant and customer receipt app.', logo: '/img/logo.svg' },
  {
    slug: 'bodapos',
    name: 'BodaPOS',
    category: 'Point of sale',
    description: 'Point of sale for retail and wholesale.',
    logo: '/img/products/bodapos.svg',
    externalConsoleUrl: 'https://www.bodapos.com/owner',
  },
  { slug: 'linearpos', name: 'LinearPOS', category: 'Point of sale', description: 'Point of sale for fast-moving counters.' },
  { slug: 'chomapos', name: 'ChomaPOS', category: 'Point of sale', description: 'Point of sale for food and hospitality.', logo: '/img/products/chomapos.svg' },
  {
    slug: 'chomapos-plus',
    name: 'ChomaPOS Plus',
    category: 'Point of sale',
    description: 'The Plus edition of ChomaPOS.',
    logo: '/img/products/chomapos-plus.svg',
    externalConsoleUrl: 'https://plus-owner.chomapos.com/',
  },
  { slug: 'nairopos', name: 'NairoPOS', category: 'Point of sale', description: 'Point of sale for multi-branch retail.', logo: '/img/products/nairopos.svg' },
  { slug: 'fursapay', name: 'FursaPay', category: 'Payments', description: 'Payments linked to digital receipts.', logo: '/img/products/fursapay.svg' },
  { slug: 'shahidibox', name: 'ShahidiBox', category: 'Receipt vault', description: 'Keeps signed eTIMS receipts from the till.', logo: '/img/products/shahidibox.png' },
  {
    slug: 'bodacop',
    name: 'BodaCop',
    category: 'Access control',
    description: 'Self-identification at the entrances of protected premises.',
    logo: '/img/products/bodacop.svg',
  },
  {
    slug: 'etims-hub',
    name: 'eTIMS Hub',
    category: 'KRA',
    description: 'etims.receipters.com: one KRA eTIMS connection for every Receipters product and business.',
    logo: '/img/logo.svg',
  },
];

/** Receipters web apps that live on their own addresses. The console links to them so nobody has to remember the URLs. */
export type WebApp = { name: string; url: string; host: string; description: string };

export const webApps: WebApp[] = [
  { name: 'eTIMS Hub', url: 'https://etims.receipters.com', host: 'etims.receipters.com', description: 'KRA eTIMS connection for every product' },
  { name: 'Receipters Sign', url: 'https://sign.receipters.com', host: 'sign.receipters.com', description: 'Send documents for e-signature' },
];

export function timeAgo(minutes: number | null): string {
  if (minutes === null) return 'Never';
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months === 1 ? '' : 's'} ago`;
}
