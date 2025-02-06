import React from "react";

//Function to Reuse Header Section
const SectionHeader = ({ title }) => (
  <div className="bg-[#F19D6A] p-2 rounded-lg">
    <h4 className="text-center text-slate-50 font-bold">{title}</h4>
  </div>
);

const indexProductService = () => {
  return (
    <div className="space-y-5">
      {/*Cover Section */}
      <div className="space-y-3">
        <SectionHeader title="Cover Images" />
        {/* <Cover /> */}
      </div>

      {/* Product Section */}
      <div className="space-y-3">
        <SectionHeader title="Product All" />
        {/* <Cover /> */}
      </div>
      {/* Service Section */}
      <div className="space-y-3">
        <SectionHeader title="Service All" />
        {/* <Cover /> */}
      </div>
    </div>
  );
};

export default indexProductService;
