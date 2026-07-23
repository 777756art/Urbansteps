import { createClient } from "@/lib/supabase/server";
import { ReviewsTable } from "@/components/admin/ReviewsTable";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Review } from "@/types";

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*, products(name, product_images(image_url))")
    .order("created_at", { ascending: false });

  const list = (reviews as Review[] | null) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Reviews" subtitle={`${list.length} review${list.length === 1 ? "" : "s"}`} />
      <ReviewsTable reviews={list} />
    </div>
  );
}
