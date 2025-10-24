import {  useState } from "react";
import { type ReactNode } from "react";
import { FilterContext } from "./FilterContext";

export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [minPrice, setMinPrice] = useState<number | undefined>();
    const [maxPrice, setMaxPrice] = useState<number | undefined>();
    const [keyword, setKeyword] = useState("");

    return (
        <FilterContext.Provider value={{
            searchQuery, setSearchQuery,
            selectedCategory, setSelectedCategory,
            minPrice, setMinPrice,
            maxPrice, setMaxPrice,
            keyword, setKeyword
        }}>
            {children}
        </FilterContext.Provider>
    );
};
