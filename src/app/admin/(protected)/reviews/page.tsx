import { createClient } from "@/lib/supabase/server";
import { ReviewsTable } from "@/components/admin/ReviewsTable";
import type { Review } from "@/types";

export default async function AdminReviewsPage() {
  const supabase = await createClient();
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*, products(name, product_images(image_url))")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Reviews</h1>
      <ReviewsTable reviews={(reviews as Review[] | null) ?? []} />
    </div>
  );
}
