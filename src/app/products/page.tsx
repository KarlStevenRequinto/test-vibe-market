import Link from "next/link";
import { categories, getByCategory, formatPrice } from "@/constants/data";

export const dynamic = "force-static";

type SearchParams = { [key: string]: string | string[] | undefined };
function getActiveCategory(searchParams: SearchParams) {
  const c = (searchParams["category"] as string) || "houses";
  return c as typeof categories[number]["key"];
}

export default function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const active = getActiveCategory(searchParams);
  const items = getByCategory(active);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.key}
            href={`/products?category=${c.key}`}
            className={`btn-ghost ${active === c.key ? "bg-blue-50 text-blue-700" : ""}`}
            aria-current={active === c.key ? "page" : undefined}
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <article key={item.id} className="card">
            <div className="relative aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.images[0]} alt={item.title} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-medium line-clamp-1">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{"type" in item && item.type === "car" ? "Car" : "Property"}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold">{formatPrice(item.price, item.currency)}</span>
                <Link href={`/products/${item.id}`} className="btn-ghost">Details</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
