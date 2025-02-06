import React from "react";
import logoCollapsed from "../../assets/HAMS/HAMSicon.svg";
import logoFull from "../../assets/HAMS/HAMSGarmentsLtd.svg";

export function Logo({ collapsed }) {
  return (
    <div className="transition-all">
      <img
        src={collapsed ? logoCollapsed : logoFull}
        alt="Co Learning Logo"
        // className={`${collapsed ? "w-[32px] m-5" : "w-[164px] m-5"}`}
        className={`${collapsed ? "w-[20px] my-5" : "w-[100px] my-5"}`}
      />
    </div>
  );
}
