"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Star, X } from "lucide-react";
import type { Review } from "@/types";
import type { ReviewStatus } from "@/types/database";
import { approveReview, deleteReview } from "@/app/admin/(protected)/reviews/actions";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-amber-400 text-amber-400" : "text-neutral-300"}
        />
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: ReviewStatus }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        status === "approved"
          ? "bg-green-100 text-green-700"
          : "bg-amber-100 text-amber-700"
      }`}
    >
      {status === "approved" ? "Approved" : "Pending"}
    </span>
  );
}

export function ReviewsTable({ reviews }: { reviews: Review[] }) {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Review | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews.filter((r) => {
      if (q) {
        const matches =
          r.products?.name?.toLowerCase().includes(q) ||
          r.customer_name.toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (ratingFilter !== "all" && r.rating !== Number(ratingFilter)) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      return true;
    });
  }, [reviews, search, ratingFilter, statusFilter]);

  function handleApprove(id: string) {
    startTransition(() => {
      approveReview(id);
    });
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status: "approved" } : prev));
  }

  function handleDelete(id: string) {
    startTransition(() => {
      deleteReview(id);
    });
    setSelected((prev) => (prev && prev.id === id ? null : prev));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product or customer name"
            className="w-full rounded-xl border border-neutral-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-blue"
          />
        </div>

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="rounded-xl border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        >
          <option value="all">All ratings</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} star{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-brand-blue"
        >
          <option value="all">All statuses</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium">Review</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((review) => {
              const image = review.products?.product_images?.[0]?.image_url;
              return (
                <tr
                  key={review.id}
                  className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-brand-gray">
                        {image && (
                          <Image src={image} alt={review.products?.name ?? ""} fill className="object-cover" />
                        )}
                      </div>
                      <span className="font-medium text-neutral-800">{review.products?.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-700">{review.customer_name}</td>
                  <td className="px-4 py-3">
                    <Stars rating={review.rating} />
                  </td>
                  <td className="max-w-[240px] px-4 py-3 truncate text-neutral-600">{review.review_text}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-neutral-500">
                    {new Date(review.created_at).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={review.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 whitespace-nowrap text-sm">
                      <button type="button" onClick={() => setSelected(review)} className="text-brand-blue hover:underline">
                        View
                      </button>
                      {review.status !== "approved" && (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handleApprove(review.id)}
                          className="text-green-700 hover:underline disabled:opacity-50"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDelete(review.id)}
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

        {filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-neutral-500">No reviews available.</p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-brand-gray">
                    {selected.products?.product_images?.[0]?.image_url && (
                      <Image
                        src={selected.products.product_images[0].image_url}
                        alt={selected.products.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-neutral-800">{selected.products?.name}</p>
                    <p className="text-sm text-neutral-500">{selected.customer_name}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-brand-gray"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mb-3 flex items-center gap-3">
                <Stars rating={selected.rating} />
                <StatusBadge status={selected.status} />
              </div>

              <p className="mb-4 text-sm leading-relaxed text-neutral-700">{selected.review_text}</p>
              <p className="mb-6 text-xs text-neutral-400">
                {new Date(selected.created_at).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              <div className="flex gap-3">
                {selected.status !== "approved" && (
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleApprove(selected.id)}
                    className="flex-1 rounded-full bg-brand-black px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-blue disabled:opacity-50"
                  >
                    Approve
                  </button>
                )}
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleDelete(selected.id)}
                  className="flex-1 rounded-full border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex-1 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
