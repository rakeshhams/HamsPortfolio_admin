import React from "react";
import Icon from "@/components/ui/Icon";

const Switch = ({
  prevIcon,
  nextIcon,
  label,
  id,
  disabled,
  value,
  onChange,
  activeClass = "bg-blue-500", // Active state color (blue when true)
  inactiveClass = "bg-gray-400", // Inactive state color (gray when false)
  wrapperClass = " ",
  labelClass = "text-slate-500 dark:text-slate-400 text-sm leading-6",
  badge,
}) => {
  return (
    <div>
      <label
        className={`flex items-center ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        } ${wrapperClass}`}
        id={id}
      >
        <input
          type="checkbox"
          className="hidden"
          checked={value}
          onChange={onChange}
          htmlFor={id}
          disabled={disabled}
        />
        <div
          className={`relative inline-flex h-5 w-[42px] items-center rounded-full transition-all duration-150 ${
            value ? activeClass : inactiveClass
          }`}
        >
          {badge && value && (
            <span className="absolute leading-[1px] left-1 top-1/2 -translate-y-1/2 capitalize font-bold text-white tracking-[1px]">
              {prevIcon ? (
                <Icon icon={prevIcon} />
              ) : (
                <span className="text-[9px]">on</span>
              )}
            </span>
          )}
          {badge && !value && (
            <span className="absolute right-1 leading-[1px] top-1/2 -translate-y-1/2 capitalize font-bold text-white tracking-[1px]">
              {nextIcon ? (
                <Icon icon={nextIcon} />
              ) : (
                <span className="text-[9px]">off</span>
              )}
            </span>
          )}

          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-all duration-150 ${
              value
                ? "translate-x-[24px]" // Position when toggled on
                : "translate-x-[2px]" // Position when toggled off
            }`}
          />
        </div>
        {label && <span className={labelClass}>{label}</span>}
      </label>
    </div>
  );
};

export default Switch;
