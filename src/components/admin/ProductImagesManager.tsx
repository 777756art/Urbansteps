"use client";

import { useTransition } from "react";
import type { ProductImage } from "@/types";
import { deleteProductImage } from "@/app/admin/(protected)/products/actions";
import { ImageUploadField } from "./ImageUploadField";

export function ProductImagesManager({
  productId,
  images,
  addAction,
}: {
  productId: string;
  images: ProductImage[];
  addAction: (formData: FormData) => void;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-medium text-brand-black">Images</h2>

      <div className="flex flex-col divide-y divide-neutral-100 rounded-xl border border-neutral-200">
        {images.map((image) => (
          <div key={image.id} className="flex items-center justify-between p-3 text-sm">
            <span className="text-neutral-700">{image.image_url}</span>
            <button
              type="button"
              disabled={isPending}
              onClick={() =>
                startTransition(() => {
                  deleteProductImage(image.id, productId);
                })
              }
              className="text-red-600 hover:underline disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <form action={addAction} className="flex flex-col gap-3">
        <ImageUploadField name="image_url" required />
        <div className="flex gap-3">
          <input
            name="alt_text"
            placeholder="Alt text (optional)"
            className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-brand-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
