import { getProducts } from "@/app/db/ProductDummy";
import Image from "next/image";
import Link from "next/link";


interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const res = await getProducts();
  return res.map((product) => ({
    id: String(product.id),
  }));
}

const ProductDetailsPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const products = await getProducts();
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-10">
        <h1 className="text-xl font-semibold text-gray-900">
          Product not found (ID: {id})
        </h1>
        <Link
          href="/"
          className="mt-4 inline-block text-sm font-medium text-[#FF6347] underline"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <Link
        href="/"
        className="text-sm font-medium text-gray-500 hover:text-gray-900"
      >
        ← Back to Home
      </Link>
   <div className="mt-4 lg:flex border-gray-200 border mx-auto w-full">
      <div className="lg:w-[50%]">
          {product.image && (
          <div className="overflow-hidden rounded-xl   bg-white p-4">
            <Image
              src={product.image}
              alt={product.title}
              width={500}
              height={100}
              className="w-full object-contain"
            />
          </div>
        )}

      </div>
        <div className="flex flex-col justify-center rounded-2xl bg-white p-6 shadow-xs lg:w-[50%]">
          <span className="text-xs font-medium text-gray-400">
            ID: {product.category}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            {product.title}
          </h1>
          <p className="mt-2 text-lg font-bold text-[#FF6347]">
            ${product.price}
          </p>
          {product.description && (
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>
          )}
          {product.description && (
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>
          )}
          {product.description && (
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;