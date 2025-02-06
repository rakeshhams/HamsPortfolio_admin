import React from "react";

//Function to Reuse Header Section
const SectionHeader = ({ title }) => (
  <div className="bg-[#F19D6A] p-2 rounded-lg">
    <h4 className="text-center text-slate-50 font-bold">{title}</h4>
  </div>
);

const indexOurBusiness = () => {
  return (
    <div className="space-y-5">
      {/* About Cover Section */}
      <div className="space-y-3">
        <SectionHeader title="About Cover Images" />
        {/* <Cover /> */}
      </div>

      {/* About hams Feature Section */}
      <div className="space-y-3">
        <SectionHeader title="About HAMS" />
        {/* <Cover /> */}
      </div>

      {/*Our Journey Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Journey" />
        {/* <Cover /> */}
      </div>

      {/* Our Concerns Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Concerns" />
        {/* <Cover /> */}
      </div>
      {/* HAMS Group Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="HAMS Group" />
        {/* <Cover /> */}
      </div>
      {/*Our Client Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Client" />
        {/* <OurAchievement /> */}
      </div>
      {/*Our Product Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our Product " />
        {/* <Cover /> */}
      </div>
      {/*Our Certifications Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Our certifications" />
        {/* <Cover /> */}
      </div>
      {/*Sustainability Sections Dynamically */}
      <div className="space-y-3">
        <SectionHeader title="Sustainable Promise" />
        {/* <Cover /> */}
      </div>
    </div>
  );
};

export default indexOurBusiness;
