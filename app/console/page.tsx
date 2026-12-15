import { redirect } from 'next/navigation';
import { consoleProducts } from '@/lib/console/data';

/** The console always shows one product: the one chosen in the Products list, starting with the first. */
export default function ConsoleHome() {
  redirect(`/console/${consoleProducts[0].slug}`);
}
