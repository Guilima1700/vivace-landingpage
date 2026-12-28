export const brand = {
  name: "Vivace Joias",
  tagline: "Brilho que tem origem",
  email: "vivaceouro@gmail.com",
  instagram: "https://www.instagram.com/vivacejoalheria/",
  contactHub: "https://linktr.ee/vivacejoalheria",
  cnpj: "55.580.837/0001-49",
  stateRegistration: "27214417-7",
  address: {
    street: "Rua Augusto Maynard, 104",
    district: "Centro",
    city: "Itabaiana",
    region: "SE",
    postalCode: "49500-214",
  },
} as const;

function httpsUrl(value?: string) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && !url.username && !url.password ? url : undefined;
  } catch {
    return undefined;
  }
}

export const siteUrl = httpsUrl(process.env.NEXT_PUBLIC_SITE_URL)?.origin;
const instagram = httpsUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL);
export const instagramUrl = instagram && ["instagram.com", "www.instagram.com"].includes(instagram.hostname)
  && /^\/[\w.]+\/?$/.test(instagram.pathname) ? instagram.href : brand.instagram;
const { street, district, city, region, postalCode } = brand.address;
const mapAddress = `${street} - ${district}, ${city} - ${region}, ${postalCode}`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapAddress)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?output=embed&hl=pt-BR&z=17&q=${encodeURIComponent(`Vivace Joias, ${mapAddress}`)}`;
