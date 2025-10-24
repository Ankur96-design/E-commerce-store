import { useEffect, useState } from "react";
import axios from "axios";
import { useFilter } from "./useFilter";
import { Tally3 } from "lucide-react";
import BookCard from "./BookCard";


interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
}

const MainContent: React.FC = () => {
  const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } = useFilter();

 
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<"all" | "cheap" | "expensive" | "popular">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const itemsPerPage = 12;

  // Fetch products
  useEffect(() => {
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${
      (currentPage - 1) * itemsPerPage
    }`;

    if (keyword) {
      url = `https://dummyjson.com/products/search?q=${keyword}`;
    }

    // ✅ Type the Axios response
    axios
      .get<{ products: Product[] }>(url)
      .then((response) => {
        setProducts(response.data.products || []);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [currentPage, keyword]);

  // Filter & sort products
  const getFilteredProducts = () => {
    let filteredProducts = [...products];

    if (selectedCategory) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= minPrice
      );
    }

    if (maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= maxPrice
      );
    }

    if (searchQuery) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sorting logic
    switch (filter) {
      case "expensive":
        return filteredProducts.sort((a, b) => b.price - a.price);
      case "cheap":
        return filteredProducts.sort((a, b) => a.price - b.price);
      case "popular":
        return filteredProducts.sort((a, b) => b.rating - a.rating);
      default:
        return filteredProducts;
    }
  };

  const filteredProducts = getFilteredProducts();
  const totalProducts = 100;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getPaginationButtons = () => {
    const buttons: number[] = [];
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);
    for (let i = startPage; i <= endPage; i++) buttons.push(i);
    return buttons;
  };

  return (
    <section className="xl:w-[55rem] mr-[10rem] lg:w-[55rem] sm:w-[40rem] xs:w-[20rem] p-5">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-5">
        {/* Filter Dropdown */}
        <div className="relative">
          <button
            className="border px-4 py-2 rounded-full flex items-center"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <Tally3 className="mr-2" />
            {filter === "all"
              ? "Filter"
              : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>

          {dropdownOpen && (
            <div className="absolute bg-white border border-gray-300 rounded mt-2 w-full sm:w-40 z-10">
              <button
                onClick={() => setFilter("cheap")}
                className="block px-4 py-2 w-full text-left hover:bg-gray-200"
              >
                Cheap
              </button>
              <button
                onClick={() => setFilter("expensive")}
                className="block px-4 py-2 w-full text-left hover:bg-gray-200"
              >
                Expensive
              </button>
              <button
                onClick={() => setFilter("popular")}
                className="block px-4 py-2 w-full text-left hover:bg-gray-200"
              >
                Popular
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mt-5">
        {filteredProducts.map((product) => (
          <BookCard
            key={product.id}
            id={product.id}
            title={product.title}
            image={product.thumbnail}
            price={product.price}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-5">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="border px-4 py-2 rounded-full"
        >
          Previous
        </button>

        <div className="flex gap-2">
          {getPaginationButtons().map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`border px-3 py-1 rounded-full ${
                currentPage === page ? "bg-gray-800 text-white" : ""
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="border px-4 py-2 rounded-full"
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default MainContent;
