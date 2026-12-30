import React from "react";

interface ClientEntry {
  name: string;
  logo?: string;
  showCaption?: boolean;
}

const topRowsClients: ClientEntry[] = [
  { name: "STARLINKS Logistics", logo: "/images/clients/starlinks.webp" },
  { name: "NASHAR Trading Company", logo: "/images/clients/nashar.webp" },
  { name: "MOSANADA Logistics", logo: "/images/clients/mosanada.webp" },
  { name: "HungerStation", logo: "/images/clients/hungerstation.webp" },
  { name: "Amazon", logo: "/images/clients/amazon.webp" },
  { name: "ABER Transportation Company", logo: "/images/clients/aber.webp" },
  { name: "BINZAGAR Co. Ltd.", logo: "/images/clients/binzagar.webp" },
  { name: "KERRY Logistics", logo: "/images/clients/kerry.webp" },
  { name: "AGILITY Logistics", logo: "/images/clients/agility.webp" },
  { name: "GULF Medical", logo: "/images/clients/gulf-medical.webp" },
];

const bottomRowClients: ClientEntry[] = [
  { name: "UNIMED Medical", logo: "/images/clients/unimed.webp" },
  {
    name: "BASEM Trading Company",
    logo: "/images/clients/basem.webp",
    showCaption: true,
  },
  { name: "ERZAM Chocolates" },
];

function ClientCell({
  client,
  className = "",
}: {
  client: ClientEntry;
  className?: string;
}) {
  return (
    <div
      className={`group flex flex-col items-center justify-center bg-white px-4 py-5 sm:px-6 sm:py-7 min-h-[112px] sm:min-h-[136px] transition-colors hover:bg-[#FAFBFD] ${className}`}
    >
      {client.logo ? (
        <>
          <img
            src={client.logo}
            alt={client.name}
            loading="lazy"
            className={`w-auto object-contain transition-transform duration-200 group-hover:scale-105 ${
              client.showCaption
                ? "h-14 sm:h-16 max-w-[160px] sm:max-w-[200px]"
                : "h-16 sm:h-20 max-w-[165px] sm:max-w-[220px]"
            }`}
          />
          {client.showCaption && (
            <span className="mt-2 text-xs sm:text-sm font-bold tracking-wide text-[#4B5563] text-center">
              {client.name}
            </span>
          )}
        </>
      ) : (
        <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#171B20] text-center leading-snug">
          {client.name}
        </span>
      )}
    </div>
  );
}

export function ClientsGrid() {
  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-200/80 shadow-xs"
    >
      {/* Rows 1 & 2: 5 columns on desktop, 2 columns on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px">
        {topRowsClients.map((client) => (
          <ClientCell key={client.name} client={client} />
        ))}
      </div>

      {/* Row 3: 3 equal wide columns on tablet/desktop, 2+1 full-width on mobile */}
      <div className="mt-px grid grid-cols-2 sm:grid-cols-3 gap-px">
        {bottomRowClients.map((client, idx) => (
          <ClientCell
            key={client.name}
            client={client}
            className={idx === 2 ? "col-span-2 sm:col-span-1" : ""}
          />
        ))}
      </div>
    </div>
  );
}
