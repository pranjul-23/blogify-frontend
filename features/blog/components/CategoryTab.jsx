"use client";

import { useState, useEffect, memo } from "react";
import { getBlogCategories } from "../api/blogApis";

function CategoryTab({ currentTab, onTabChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await getBlogCategories();
        setCategories(result?.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="flex justify-center gap-6 my-10">
      <button
        className={`${
          currentTab === "All"
            ? "bg-blue-700 text-white py-1 px-4 rounded-sm"
            : ""
        } cursor-pointer`}
        onClick={() => onTabChange("All")}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`${
            currentTab === category?.name
              ? "bg-blue-700 text-white py-1 px-4 rounded-sm"
              : ""
          } cursor-pointer`}
          onClick={() => onTabChange(category?.name)}
        >
          {category?.name}
        </button>
      ))}
    </div>
  );
}

export default memo(CategoryTab);
