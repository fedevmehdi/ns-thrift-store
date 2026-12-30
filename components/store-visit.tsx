import { ArrowUpRight, MapPin } from "lucide-react";
import { chatLink, storeLocation } from "@/lib/store";

export default function StoreVisit() {
  const { latitude, longitude, area, approximate, address } = storeLocation;
  const pin = `${latitude},${longitude}`;
  const params = new URLSearchParams({
    bbox: [
      longitude - 0.012,
      latitude - 0.007,
      longitude + 0.012,
      latitude + 0.007,
    ].join(","),
    layer: "mapnik",
    marker: pin,
  });
  return (
    <section id="visit" className="visit wrap" aria-labelledby="visit-title">
      <div>
        <div className="eyebrow">
          <MapPin size={14} /> VISIT THE STORE
        </div>
        <h2 id="visit-title">
          {area.split(",")[0].toUpperCase()},<br />
          {area.split(",")[1]?.trim().toUpperCase()}.
        </h2>
        <p>
          {approximate
            ? `NS Thrifts is based in ${area}. The pin shows the neighbourhood. Message us for the shop entrance and visiting hours before travelling.`
            : `${address}, ${area}. Message us to confirm visiting hours.`}
        </p>
        <a
          className="button dark"
          href={chatLink(
            "Hi NS Thrifts! I'd like to visit. Please send the shop pin and visiting hours.",
          )}
          target="_blank"
          rel="noreferrer"
        >
          Plan a visit <ArrowUpRight size={16} />
        </a>
      </div>
      <figure className="map-frame">
        <iframe
          title={`Map of ${area}${approximate ? ", approximate area pin" : ", shop location"}`}
          loading="lazy"
          src={`https://www.openstreetmap.org/export/embed.html?${params}`}
          referrerPolicy="no-referrer"
        />
        <figcaption>
          <span>{approximate ? "Approximate area pin" : address}</span>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin)}`}
            target="_blank"
            rel="noreferrer"
          >
            Open map <ArrowUpRight size={14} />
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
