
import { notFound } from "next/navigation";
import PropertyDetail from "@/components/properties/PropertyDetail";

export const instant = false;

export default async function Page({ params }) {
  const { id } = await params;

  try {
    const response = await fetch(
      `https://rentease-production-327d42b2.up.railway.app/api/properties/${id}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      notFound();
    }

    const property = await response.json();

    return <PropertyDetail property={property} />;
  } catch (error) {
    console.error("Failed to fetch property:", error);
    notFound();
  }
}
