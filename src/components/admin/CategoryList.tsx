"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { AdminCategory } from "@/types";
import { deleteCategory, updateCategory } from "@/app/admin/(protected)/categories/actions";
import { ImageUploadField } from "./ImageUploadField";
import { Card } from "@/components/ui/Card";

function EditCategoryModal({
  category,
  onClose,
}: {
  category: AdminCategory | null;
  onClose: () => void;
}) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    if (!category) return;
    await updateCategory(category.id, formData);
    onClose();
  }

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-brand-black">Edit Category</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-brand-gray"
              >
                <X size={18} />
              </button>
            </div>

            <form
              action={(formData) => startTransition(() => handleSubmit(formData))}
              className="flex flex-col gap-4"
            >
              <label className="flex flex-col gap-1 text-sm">
                Name
                <input
                  name="name"
                  required
                  defaultValue={category.name}
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </label>

              <label className="flex flex-col gap-1 text-sm">
                Image
                <ImageUploadField name="image_url" defaultValue={category.image_url ?? ""} />
              </label>

              <button
                type="submit"
                disabled={isPending}
                className="mt-2 rounded-full bg-brand-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-blue disabled:opacity-50"
              >
                Save changes
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CategoryList({ categories }: { categories: AdminCategory[] }) {
  const [isPending, startTransition] = useTransition();
  const [editing, setEditing] = useState<AdminCategory | null>(null);

  return (
    <Card className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm">
        <thead>
          <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
            <th className="px-4 py-3 font-medium">Category Image</th>
            <th className="px-4 py-3 font-medium">Category Name</th>
            <th className="px-4 py-3 font-medium">Product Count</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr
              key={category.id}
              className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50"
            >
              <td className="px-4 py-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-brand-gray">
                  {category.image_url && (
                    <Image src={category.image_url} alt={category.name} fill className="object-cover" />
                  )}
                </div>
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-neutral-800">{category.name}</p>
                <p className="text-xs text-neutral-500">{category.slug}</p>
              </td>
              <td className="px-4 py-3 text-neutral-600">{category.products?.[0]?.count ?? 0}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditing(category)}
                    className="text-brand-blue hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(() => {
                        deleteCategory(category.id);
                      })
                    }
                    className="text-red-600 hover:underline disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {categories.length === 0 && (
        <p className="px-4 py-10 text-center text-sm text-neutral-500">No categories available.</p>
      )}

      <EditCategoryModal category={editing} onClose={() => setEditing(null)} />
    </Card>
  );
}
