import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Icon from "@/components/ui/Icon";
import SortIcon from "../../assets/Images/sortIcon.svg";

const SortDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { label: "Latest", value: "latest" },
    { label: "Video Views: High to Low", value: "views_high_to_low" },
    { label: "Most Feedbacks", value: "feedbacks_high_to_low" },
  ];

  const handleCheckboxChange = (option) => {
    const updatedValue = value.includes(option)
      ? value.filter((item) => item !== option)
      : [...value, option];

    onChange(updatedValue);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex gap-2 justify-between items-center w-full px-3 py-2 text-xs font-medium text-[#8C8D8D] bg-white border rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <img src={SortIcon} alt="" />
        <span>Sort</span>
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-2 w-56 bg-white border rounded-md shadow-lg">
            <div className="px-3 py-2 border-b">
                <p className="">Sort By</p>
            </div>
          <div className="py-2">
            {sortOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="w-4 h-4 mr-3 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={value.includes(option.value)}
                  onChange={() => handleCheckboxChange(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;
