
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Tooltip,
} from "@mui/material";

import { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiRefreshCw,
  FiSearch,
} from "react-icons/fi";

import {
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

const Filter = ({categories}) => {
  

  const [searchParams] = useSearchParams();

  const pathname = useLocation().pathname;
  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");

  // Read filter values from URL
  useEffect(() => {
    setCategory(searchParams.get("category") || "all");
    setSortOrder(searchParams.get("sortby") || "asc");
    setSearchTerm(searchParams.get("keyword") || "");
  }, [searchParams]);

  // Search with debounce
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);

      if (searchTerm.trim()) {
        params.set("keyword", searchTerm.trim());
      } else {
        params.delete("keyword");
      }

      // Navigate only when URL actually changes
      if (params.toString() !== searchParams.toString()) {
        navigate({
          pathname,
          search: params.toString() ? `?${params.toString()}` : "",
        });
      }
    }, 700);

    return () => clearTimeout(handler);
  }, [searchTerm, searchParams, navigate, pathname]);

  // Category change
  const handleCategoryChange = (event) => {
    const selectedCategory = event.target.value;

    const params = new URLSearchParams(searchParams);

    if (selectedCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", selectedCategory);
    }

    setCategory(selectedCategory);

    navigate({
      pathname,
      search: params.toString() ? `?${params.toString()}` : "",
    });
  };

  // Sort order change
  const toggleSortOrder = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";

    setSortOrder(newOrder);

    const params = new URLSearchParams(searchParams);
    params.set("sortby", newOrder);

    navigate({
      pathname,
      search: `?${params.toString()}`,
    });
  };

  // Clear all filters
  const handleClearFilter = () => {
    setCategory("all");
    setSortOrder("asc");
    setSearchTerm("");

    navigate(pathname);
  };

  return (
    <div className="flex lg:flex-row flex-col-reverse lg:justify-between justify-center items-center gap-4">

      {/* SEARCH BAR */}
      <div className="relative flex items-center 2xl:w-[450px] sm:w-[420px] w-full">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-400 text-slate-800 rounded-md py-2 pl-10 pr-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1976d2]"
        />

        <FiSearch className="absolute left-3 text-gray-400" size={20} />
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex sm:flex-row flex-col gap-4 items-center">
        <FormControl variant="outlined" size="small">
          <InputLabel id="category-select-label">
            Category
          </InputLabel>

          <Select
            labelId="category-select-label"
            value={category}
            onChange={handleCategoryChange}
            label="Category"
            className="min-w-[120px]"
          >
            <MenuItem value="all">All</MenuItem>

            {categories.map((cat) => (
              <MenuItem
                key={cat.categoryId}
                value={cat.categoryName}
              >
                {cat.categoryName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* SORT BUTTON */}
        <Tooltip title={`Sort by Price: ${sortOrder}`}>
          <Button
            onClick={toggleSortOrder}
            variant="contained"
            color="primary"
            className="flex items-center gap-2 h-10"
          >
            Sort By

            {sortOrder === "asc" ? (
              <FiArrowUp className="text-white" size={16} />
            ) : (
              <FiArrowDown className="text-white" size={16} />
            )}
          </Button>
        </Tooltip>

        {/* CLEAR FILTER */}
        <button
          onClick={handleClearFilter}
          className="flex items-center gap-2 bg-rose-900 text-white px-3 py-2 rounded-md transition duration-300 ease-in shadow-md focus:outline-none"
        >
          <FiRefreshCw className="text-white" size={16} />
          <span className="font-semibold">Clear Filter</span>
        </button>
      </div>
    </div>
  );
};

export default Filter;
