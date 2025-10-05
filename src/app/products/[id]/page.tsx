import { getListing, formatPrice } from "@/constants/data";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getListing(id);
  if (!item) return notFound();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card">
        <div className="relative aspect-[4/3]">
          <Image src={item.images[0]} alt={item.title} fill className="object-cover" />
        </div>
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{item.title}</h1>
        <p className="text-gray-600">{item.location}</p>
        <p className="text-2xl font-bold">{formatPrice(item.price, item.currency)}</p>

        {item.type === "car" ? (
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Specifications</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>Make: {item.specs.make}</li>
              <li>Model: {item.specs.model}</li>
              <li>Year: {item.specs.year}</li>
              <li>Mileage: {item.specs.mileageKm.toLocaleString()} km</li>
              <li>Transmission: {item.specs.transmission}</li>
              <li>Fuel: {item.specs.fuel}</li>
              <li>Color: {item.specs.color}</li>
              <li>Condition: {item.specs.condition}</li>
              {item.specs.drivetrain && <li>Drivetrain: {item.specs.drivetrain}</li>}
              {item.specs.bodyType && <li>Body: {item.specs.bodyType}</li>}
              {typeof item.specs.owners !== 'undefined' && <li>Owners: {item.specs.owners}</li>}
            </ul>
          </div>
        ) : (
          <div className="card p-4">
            <h2 className="font-semibold mb-2">Property Details</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {item.details.propertyType && <li>Type: {item.details.propertyType}</li>}
              {item.details.lotSizeSqm && <li>Lot Size: {item.details.lotSizeSqm} sqm</li>}
              {item.details.floorAreaSqm && <li>Floor Area: {item.details.floorAreaSqm} sqm</li>}
              {typeof item.details.bedrooms !== 'undefined' && <li>Bedrooms: {item.details.bedrooms}</li>}
              {typeof item.details.bathrooms !== 'undefined' && <li>Bathrooms: {item.details.bathrooms}</li>}
              {typeof item.details.parking !== 'undefined' && <li>Parking: {item.details.parking}</li>}
              {typeof item.details.furnished !== 'undefined' && <li>Furnished: {item.details.furnished ? 'Yes' : 'No'}</li>}
              {item.details.yearBuilt && <li>Year Built: {item.details.yearBuilt}</li>}
              {item.details.facing && <li>Facing: {item.details.facing}</li>}
            </ul>
          </div>
        )}

        <div className="card p-4">
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-sm text-gray-700">{item.description}</p>
        </div>

        <div className="flex gap-2">
          <button className="btn">Contact Seller</button>
          <button className="btn-ghost">Save</button>
        </div>
      </div>
    </div>
  );
}
