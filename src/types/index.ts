import type { Database } from "./database";

export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type ProductImage = Database["public"]["Tables"]["product_images"]["Row"];
export type ProductSize = Database["public"]["Tables"]["product_sizes"]["Row"];
export type Address = Database["public"]["Tables"]["addresses"]["Row"];
export type CartItemRow = Database["public"]["Tables"]["cart_items"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type OrderItem = Database["public"]["Tables"]["order_items"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type ReviewRow = Database["public"]["Tables"]["reviews"]["Row"];
export type StoreSettings = Database["public"]["Tables"]["store_settings"]["Row"];

export type Product = ProductRow & {
  product_images: ProductImage[];
  product_sizes: ProductSize[];
};

export type CartItem = CartItemRow & {
  products: Pick<ProductRow, "id" | "name" | "slug" | "price" | "compare_at_price"> & {
    product_images: Pick<ProductImage, "image_url">[];
  };
};

export type Review = ReviewRow & {
  products: Pick<ProductRow, "name"> & {
    product_images: Pick<ProductImage, "image_url">[];
  };
};

export type AdminProduct = ProductRow & {
  product_images: Pick<ProductImage, "image_url">[];
  categories: Pick<Category, "name"> | null;
};

export type AdminOrder = Order & {
  profiles: Pick<Profile, "full_name" | "email"> | null;
};

export type CustomerProfile = Profile & {
  orders: { count: number }[];
};

export type AdminCategory = Category & {
  products: { count: number }[];
};

export type OrderItemWithProduct = OrderItem & {
  products:
    | (Pick<ProductRow, "slug" | "sku" | "compare_at_price"> & {
        product_images: Pick<ProductImage, "image_url">[];
      })
    | null;
};
