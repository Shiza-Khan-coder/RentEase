"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";

const properties = [
  {
    id: 1,
    name: "Nova Villa",
    city: "Karachi",
    position: [24.8138, 67.0307],
  },
  {
    id: 2,
    name: "Olive Residence",
    city: "Karachi",
    position: [24.8135, 67.0301],
  },
  {
    id: 3,
    name: "Pearl Heights",
    city: "Karachi",
    position: [24.8615, 67.0099],
  },
  {
    id: 4,
    name: "The Sage House",
    city: "Lahore",
    position: [31.4697, 74.2728],
  },
  {
    id: 5,
    name: "Rosewood Apartment",
    city: "Lahore",
    position: [31.5204, 74.3587],
  },
  {
    id: 6,
    name: "The Courtyard",
    city: "Lahore",
    position: [31.4697, 74.2728],
  },
  {
    id: 7,
    name: "Cedar Villa",
    city: "Islamabad",
    position: [33.7198, 73.0749],
  },
  {
    id: 8,
    name: "The Vista Apartment",
    city: "Islamabad",
    position: [33.7008, 72.9686],
  },
  {
    id: 9,
    name: "Pine Residence",
    city: "Islamabad",
    position: [33.6844, 73.0479],
  },
];

const customIcon = L.divIcon({
  className: "rentease-map-marker",
  html: `
    <div style="
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: #26313f;
      border: 4px solid #fffdf8;
      box-shadow: 0 6px 18px rgba(38,49,63,0.28);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 16px;
      font-weight: 700;
    ">
      R
    </div>
  `,
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

export default function LocationMap() {
  return (
    <div className="h-125 w-full overflow-hidden rounded-[28px]">
      <MapContainer
        center={[30.3753, 69.3451]}
        zoom={5}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {properties.map((property) => (
          <Marker
            key={property.id}
            position={property.position}
            icon={customIcon}
          >
            <Popup>
              <div className="min-w-42.5">
                <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8a9a82]">
                  {property.city}
                </p>

                <h3 className="mt-1 text-base font-semibold text-[#26313f]">
                  {property.name}
                </h3>

                <Link
                  href={`/properties/${property.id}`}
                  className="mt-2 inline-block text-xs font-semibold text-[#30483a]"
                >
                  View property →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}