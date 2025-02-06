import React from "react";
import HomeCover from "./Tools/HomeCover/index";
import HomeFeature from "./Tools/HomeCoverFeature/index";

// ✅ Function to Reuse Header Section
const SectionHeader = ({ title }) => (
  <div className="bg-[#F19D6A] p-2 rounded-lg">
    <h4 className="text-center text-slate-50 font-bold">{title}</h4>
  </div>
);

const IndexHome = () => {
  return (
    <div className="space-y-5">
      {/* Home Cover Section */}
      <div className="space-y-3">
        <SectionHeader title="Home Cover Content" />
        <HomeCover />
      </div>

      {/* Home Cover Feature Section */}
      <div className="space-y-3">
        <SectionHeader title="Home Feature" />
        <HomeFeature />
      </div>

      {/* About Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="About HAMS" />
        <p className="text-gray-600 text-center">More content goes here...</p>
      </div>

      {/* About Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Home Five Card" />
        <p className="text-gray-600 text-center">More content goes here...</p>
      </div>
      {/* About Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Home Five Card" />
        <p className="text-gray-600 text-center">More content goes here...</p>
      </div>
    </div>
  );
};

export default IndexHome;
