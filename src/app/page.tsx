import Image from "next/image";
import Link from "next/link";
import { getTrending, getFeaturedByCategory, categories, formatPrice } from "@/constants/data";

export default function Home() {
  const trending = getTrending(9);
  const featuredCars = getFeaturedByCategory("cars");
  const featuredHouses = getFeaturedByCategory("houses");
  return (
    <div className="space-y-10">
      <section aria-labelledby="hero" className="animate-fade-up">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <h1 id="hero" className="text-2xl sm:text-3xl font-semibold">Find your next car or property</h1>
          <p className="mt-2 text-white/90">Explore trending listings across cars, houses, condos, rentals, and more.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c)=> (
              <Link key={c.key} href={`/products?category=${c.key}`} className="btn-ghost bg-white/10 text-white hover:bg-white/20">
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="trending">
        <div className="flex items-center justify-between mb-3">
          <h2 id="trending" className="text-xl font-semibold">Trending now</h2>
          <Link href="/products" className="btn-ghost">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {trending.map((item) => (
            <article key={item.id} className="card animate-fade-up">
              <div className="relative aspect-[4/3]">
                <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
                <Link href={`/products/${item.id}`} className="btn absolute bottom-3 right-3">View</Link>
              </div>
              <div className="p-4">
                <h3 className="font-medium line-clamp-1">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.type === "car" ? "Car" : "Property"} • {item.location}</p>
                <p className="mt-2 font-semibold">{formatPrice(item.price, item.currency)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-cars">
        <h2 id="featured-cars" className="text-xl font-semibold mb-3">Featured Cars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {featuredCars.map((item) => (
            <article key={item.id} className="card">
              <div className="relative aspect-[4/3]">
                <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-medium line-clamp-1">{item.title}</h3>
                {item.type === "car" && (
                  <p className="mt-1 text-sm text-gray-600">{item.specs.make} {item.specs.model} • {item.specs.year}</p>
                )}
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(item.price, item.currency)}</span>
                  <Link href={`/products/${item.id}`} className="btn-ghost">Details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-houses">
        <h2 id="featured-houses" className="text-xl font-semibold mb-3">Featured Houses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {featuredHouses.map((item) => (
            <article key={item.id} className="card">
              <div className="relative aspect-[4/3]">
                <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-medium line-clamp-1">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.location}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(item.price, item.currency)}</span>
                  <Link href={`/products/${item.id}`} className="btn-ghost">Details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
