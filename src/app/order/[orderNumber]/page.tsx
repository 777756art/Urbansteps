import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { OrderHero } from "@/components/order-success/OrderHero";
import { OrderProgressTracker } from "@/components/order-success/OrderProgressTracker";
import { ShippingCard } from "@/components/order-success/ShippingCard";
import { OrderItemsCard } from "@/components/order-success/OrderItemsCard";
import { PaymentSummaryCard } from "@/components/order-success/PaymentSummaryCard";
import { DeliveryTimelineCard } from "@/components/order-success/DeliveryTimelineCard";
import { OrderActions } from "@/components/order-success/OrderActions";
import { SupportCard } from "@/components/order-success/SupportCard";
import { RecommendedProducts } from "@/components/order-success/RecommendedProducts";
import { Newsletter } from "@/components/home/Newsletter";
import type { Order, OrderItemWithProduct, Product } from "@/types";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=/order/${orderNumber}`);
  }

  const { data: orderData } = await supabase
    .from("orders")
    .select("*")
    .eq("order_number", orderNumber)
    .single();

  if (!orderData) {
    notFound();
  }

  const order = orderData as Order;

  const { data: itemsData } = await supabase
    .from("order_items")
    .select("*, products(slug, sku, compare_at_price, product_images(image_url))")
    .eq("order_id", order.id);

  const items = (itemsData as OrderItemWithProduct[] | null) ?? [];

  const subtotal = items.reduce((sum, item) => sum + Number(item.unit_price) * item.quantity, 0);
  const discount = items.reduce((sum, item) => {
    const compareAt = item.products?.compare_at_price ?? null;
    if (compareAt == null || Number(compareAt) <= Number(item.unit_price)) return sum;
    return sum + (Number(compareAt) - Number(item.unit_price)) * item.quantity;
  }, 0);

  const orderedProductIds = items.map((item) => item.product_id).filter(Boolean);
  const { data: recommendedData } = await supabase
    .from("products")
    .select("*, product_images(*), product_sizes(*)")
    .eq("is_active", true)
    .not("id", "in", `(${orderedProductIds.join(",") || "00000000-0000-0000-0000-000000000000"})`)
    .order("created_at", { ascending: false })
    .limit(4);
  const recommended = (recommendedData as Product[] | null) ?? [];

  const shipping = order.shipping_address as {
    full_name: string;
    phone: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    postal_code: string;
  };

  return (
    <div className="bg-[#FAF8F5]">
      <div className="mx-auto max-w-4xl px-4 py-12 pb-28 sm:px-6 sm:py-16 lg:pb-16">
        <OrderHero
          orderNumber={order.order_number}
          createdAt={order.created_at}
          paymentMethod="Cash on Delivery"
          status={order.status}
        />

        <div className="mt-8 flex flex-col gap-6">
          {order.status !== "cancelled" && <OrderProgressTracker status={order.status} />}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ShippingCard shipping={shipping} email={user.email ?? ""} />
            <DeliveryTimelineCard createdAt={order.created_at} status={order.status} />
          </div>

          <OrderItemsCard items={items} />
          <PaymentSummaryCard
            subtotal={subtotal}
            discount={discount}
            total={Number(order.total_amount)}
            status={order.status}
          />

          <OrderActions
            orderId={order.id}
            orderNumber={order.order_number}
            status={order.status}
            total={Number(order.total_amount)}
          />

          <RecommendedProducts products={recommended} isLoggedIn={!!user} />

          <SupportCard />

          <Newsletter />
        </div>
      </div>
    </div>
  );
}
