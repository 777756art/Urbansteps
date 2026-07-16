"use client";

import { useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { AdminProduct } from "@/types";
import { deleteProduct } from "@/app/admin/(protected)/products/actions";

export function ProductList({ products }: { products: AdminProduct[] }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
      <table className="w-full min-w-[760px] text-sm">
        <thead>
          <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
            <th className="px-4 py-3 font-medium">Image</th>
            <th className="px-4 py-3 font-medium">Product Name</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Stock</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const image = product.product_images?.[0]?.image_url;
            return (
              <tr
                key={product.id}
                className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50"
              >
                <td className="px-4 py-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-brand-gray">
                    {image && <Image src={image} alt={product.name} fill className="object-cover" />}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-neutral-800">{product.name}</td>
                <td className="px-4 py-3 text-neutral-600">{product.categories?.name ?? "—"}</td>
                <td className="px-4 py-3 text-neutral-800">
                  ₹{Number(product.price).toFixed(2)}
                </td>
                <td className="px-4 py-3 text-neutral-600">{product.stock_quantity}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      product.is_active
                        ? "bg-green-100 text-green-700"
                        : "bg-neutral-200 text-neutral-600"
                    }`}
                  >
                    {product.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3 whitespace-nowrap">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-brand-blue hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() =>
                        startTransition(() => {
                          deleteProduct(product.id);
                        })
                      }
                      className="text-red-600 hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {products.length === 0 && (
        <p className="px-4 py-10 text-center text-sm text-neutral-500">No products available.</p>
      )}
    </div>
  );
}
