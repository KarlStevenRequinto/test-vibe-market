"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { listings, formatPrice } from "@/constants/data";

export default function ProfilePage() {
  const [user, setUser] = useState<{ email: string } | null>(null);
  useEffect(() => {
    const raw = localStorage.getItem("vm_auth");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const userListings = listings.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">{user?.email?.[0]?.toUpperCase() || "U"}</div>
        <div>
          <h1 className="text-2xl font-semibold">{user?.email || "Guest"}</h1>
          <p className="text-gray-600">Member since 2024</p>
          <div className="mt-2 flex gap-2">
            <button className="btn">Chat</button>
            <a className="btn-ghost" href={`mailto:${user?.email || "seller@example.com"}`}>Email</a>
          </div>
        </div>
      </div>

      <section aria-labelledby="listings">
        <h2 id="listings" className="text-xl font-semibold mb-3">Your Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {userListings.map((item) => (
            <article key={item.id} className="card">
              <div className="relative aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.images[0]} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-medium line-clamp-1">{item.title}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(item.price, item.currency)}</span>
                  <Link href={`/products/${item.id}`} className="btn-ghost">View</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="activity">
        <h2 id="activity" className="text-xl font-semibold mb-3">Recent Activity</h2>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>Messaged seller about 2021 Fortuner</li>
          <li>Saved Downtown Studio Condo</li>
          <li>Edited listing: House & Lot in Ayala Subdivision</li>
        </ul>
      </section>
    </div>
  );
}

