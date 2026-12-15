import type { ConsoleProduct } from '@/lib/console/data';

/** A product's own logo on a white tile; products without a logo yet show their initials. */
export default function ProductLogo({ product, size = 44 }: { product: ConsoleProduct; size?: number }) {
  const initials = product.name.replace(/[^A-Z]/g, '').slice(0, 2) || product.name.slice(0, 2).toUpperCase();
  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-white"
      style={{ width: size, height: size }}
    >
      {product.logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- small static brand marks, SVG and PNG
        <img src={product.logo} alt="" width={size - 10} height={size - 10} className="object-contain" style={{ width: size - 10, height: size - 10 }} />
      ) : (
        <span className="font-semibold text-primary" style={{ fontSize: size * 0.34 }}>{initials}</span>
      )}
    </span>
  );
}
