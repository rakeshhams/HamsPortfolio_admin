import React from "react";
import HomeCover from "./Tools/HomeCover/index";
import HomeFeature from "./Tools/HomeCoverFeature/index";
import OurClient from "./Tools/OurClient/index";
import OurAchievement from "./Tools/OurAchievement/index";

//Function to Reuse Header Section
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
      {/* Company Wise Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Company Wise Card" />
        <p className="text-gray-600 text-center">More content goes here...</p>
      </div>
      {/*Discover Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Discover What" />
        {/* <OurAchievement /> */}
      </div>
      {/*Our Product Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Product " />
        {/* <OurAchievement /> */}
        <h2 className="text-center text-primary-500 font-bold">
          All Work in Product & Service Tab
        </h2>
      </div>
      {/*Explore HAMS Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Explore HAMS" />
        {/* <OurAchievement /> */}
      </div>
      {/*Sustainability Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Sustainable Promise" />
        {/* <OurAchievement /> */}
      </div>
      {/* Out Achievements Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Achievements" />
        <OurAchievement />
      </div>
      {/* Out Client Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Client" />
        <OurClient />
      </div>
    </div>
  );
};

export default IndexHome;
