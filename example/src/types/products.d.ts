// Auto-generated type definitions
// Generated at: 2025-08-20T02:22:41.548Z

export interface ProductsItemSpecificationsDisplay {
  size: string;
  resolution: string;
  type: string;
}

export interface ProductsItemSpecifications {
  cpu: string;
  ram: string;
  storage: string;
  display: ProductsItemSpecificationsDisplay;
}

export interface ProductsItemReviewsItem {
  rating: number;
  comment: string;
  author: string;
}

export interface ProductsItem {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
  specifications: ProductsItemSpecifications;
  reviews: ProductsItemReviewsItem[];
  tags: (string)[];
}

export type Products = ProductsItem[];

export default Products;
