import Categories from "@/components/Categories";
import HeroBanner from "@/components/HeroBanner";
import ProductList from "@/components/ProductList";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div className="">
      <div className="mt-4">
        <Categories />
      </div>
      <HeroBanner />
      <ProductList category={category} params="homepage" />
    </div>
  );
};

export default Homepage;