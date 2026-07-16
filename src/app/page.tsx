import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { BestSellers } from "@/components/home/BestSellers";
import { NewArrivalBanner } from "@/components/home/NewArrivalBanner";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { BrandPartners } from "@/components/home/BrandPartners";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import type { Product } from "@/types";

export default async function HomePage() {
  let products: Product[] = MOCK_PRODUCTS;
  let isLoggedIn = false;

  if (isSupabaseConfigured) {
    const supabase = await createClient();

    const { data: productsData } = await supabase
      .from("products")
      .select("*, product_images(*), product_sizes(*)")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(12);
    products = (productsData as Product[] | null) ?? [];

    const {
      data: { user },
    } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  }

  return (
    <div>
      <HeroBanner />
      <FeaturedCategories />
      <BestSellers products={products} isLoggedIn={isLoggedIn} />
      <NewArrivalBanner />
      <WhyChooseUs />
      <TrendingProducts products={[...products].reverse()} isLoggedIn={isLoggedIn} />
      <Testimonials />
      <BrandPartners />
      <InstagramGallery />
    </div>
  );
}
