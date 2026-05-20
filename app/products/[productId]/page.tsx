import { ProductDetailPageContent } from "@/components/products/product-detail-page-content";

type ProductPageProps = {
  params: Promise<{ productId: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;

  return <ProductDetailPageContent productId={productId} />;
}
