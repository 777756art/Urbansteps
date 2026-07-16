import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import { ProductImagesManager } from "@/components/admin/ProductImagesManager";
import { ProductSizesManager } from "@/components/admin/ProductSizesManager";
import { updateProduct, addProductImage, addProductSize } from "../../actions";
import type { Category, ProductImage, ProductSize, ProductRow } from "@/types";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*, product_images(*), product_sizes(*)")
    .eq("id", id)
    .single();

  if (!product) {
    notFound();
  }

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  const updateProductWithId = updateProduct.bind(null, id);
  const addProductImageWithId = addProductImage.bind(null, id);
  const addProductSizeWithId = addProductSize.bind(null, id);

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="mb-6 text-2xl font-semibold text-brand-black">Edit Product</h1>
        <ProductForm
          product={product as ProductRow}
          categories={(categories as Category[] | null) ?? []}
          action={updateProductWithId}
        />
      </div>

      <ProductImagesManager
        productId={id}
        images={(product.product_images as ProductImage[]) ?? []}
        addAction={addProductImageWithId}
      />

      <ProductSizesManager
        productId={id}
        sizes={(product.product_sizes as ProductSize[]) ?? []}
        addAction={addProductSizeWithId}
      />
    </div>
  );
}
