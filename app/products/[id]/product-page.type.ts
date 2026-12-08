export type Product = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  seller: {
    id: string;
    name: string;
    pfpUrl: string;
    rating: number;
  };
  specs: { label: string; value: string }[];
  condition: string;
  category: string;
  stock: number;
  location: string;
  createdAt: string;
  reviews: {
    average: number;
    count: number;
  };
};

export type Products = Record<string, Product>;
