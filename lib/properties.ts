export type Property = {
  id: string;
  name: string;
  location: string;
  type: string;
  priceLabel: string;
  description: string;
  image: string;
  tag?: string;
  websiteUrl: string;
};

// Optional property lookup catalogue used when a specific ?property= query parameter is supplied.
export const properties: Property[] = [];

export function getProperty(id: string | null | undefined) {
  if (!id) return undefined;
  return properties.find((property) => property.id === id);
}
