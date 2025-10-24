import { createContext } from "react";

export interface FilterContextType {   
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
    minPrice?: number;
    setMinPrice: (price?: number) => void;
    maxPrice?: number;
    setMaxPrice: (price?: number) => void;
    keyword: string;
    setKeyword: (keyword: string) => void;
}

export const FilterContext = createContext<FilterContextType | undefined>(undefined);
