import React, { useEffect, useState } from "react";
import { useFilter } from "../components/FilterContext"; 

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

const Sidebar: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
    setKeyword,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching product categories", error);
      }
    };
    fetchCategories();
  }, []);

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMaxPrice(value ? parseFloat(value) : undefined);
  };

  const handleRadioChangeCategories = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeywordClick = (keyword: string) => {
    setKeyword(keyword);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setKeyword("");
  };

  return (
    <div className="w-64 p-5 h-screen border-r overflow-y-auto">
      <h1 className="text-2xl font-bold mb-10 mt-4">React Store</h1>

      {/* Search */}
      <input
        type="text"
        className="border-2 rounded px-2 mb-4 w-full"
        placeholder="Search Product"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Price filters */}
      <div className="flex justify-center mt-3 items-center gap-2 mb-5">
        <input
          type="number"
          className="border-2 px-3 py-2 w-full"
          placeholder="Min"
          value={minPrice ?? ""}
          onChange={handleMinPriceChange}
        />
        <input
          type="number"
          className="border-2 px-3 py-2 w-full"
          placeholder="Max"
          value={maxPrice ?? ""}
          onChange={handleMaxPriceChange}
        />
      </div>

      {/* Categories */}
      <div className="mb-5">
        <h2 className="text-xl font-semibold mb-3">Categories</h2>
        {categories.map((category, index) => (
          <label key={index} className="block mb-2">
            <input
              type="radio"
              name="category"
              value={category}
              onChange={() => handleRadioChangeCategories(category)}
              className="mr-2 w-[16px] h-[16px]"
              checked={selectedCategory === category}
            />
            {category.toUpperCase()}
          </label>
        ))}
      </div>

      {/* Keywords */}
      <div className="mb-5 mt-4">
        <h2 className="text-xl font-semibold mb-3">Keywords</h2>
        <div>
          {keywords.map((kw, index) => (
            <button
              key={index}
              onClick={() => handleKeywordClick(kw)}
              className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
            >
              {kw.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleResetFilters}
        className="w-full py-2 bg-black text-white rounded mt-5"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default Sidebar;
