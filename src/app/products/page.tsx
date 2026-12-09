
import connectDB from "@/lib/mongodb";
import Product from "@/lib/model";
import ProductSearch, { type ProductItem } from "@/components/ProductSearch";

type Props = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category || "all";

  let products: ProductItem[];

  try {
    await connectDB();

    const databaseProducts = await Product.find().lean();
    products = databaseProducts.map((product) => ({
      id: product._id.toString(),
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      stock: product.stock,
    }));
  } catch (error) {
    console.error("Failed to load products:", error);

    return (
      <main className="min-h-screen bg-stone-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-xl border border-red-200 bg-white p-6">
            <h1 className="text-3xl font-bold text-stone-900">Our Products</h1>
            <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-700">
              Products could not be loaded. Please try again later.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            The Cartwell collection
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            Find your next favorite
          </h1>
          <p className="mt-2 max-w-2xl text-stone-600">
            Browse the collection, search by name, or narrow things down by category.
          </p>
        </div>
        <ProductSearch
          key={category}
          products={products}
          initialCategory={category}
        />
      </div>
    </main>
  );
}
