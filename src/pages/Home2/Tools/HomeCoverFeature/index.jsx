import React, { useState } from "react";
import { useGetApiQuery } from "@/store/slices/commonSlice";
import Modal from "@/components/ui/Modal";
import { Edit } from "lucide-react";
import Tooltip from "@/components/ui/Tooltip";
import EditSlider from "./edit";

const Index = () => {
  const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

  const [state, setState] = useState({
    isEditModalOpen: false,
    currentItem: null,
  });

  const {
    data: sliderData,
    isLoading,
    refetch,
  } = useGetApiQuery({
    url: `admin/slider-feature-section`,
  });

  const handleEditModalOpen = () => {
    setState({
      isEditModalOpen: true,
      currentItem: sliderData,
    });
  };

  const handleEditModalClose = () => {
    setState({
      isEditModalOpen: false,
      currentItem: null,
    });
    refetch();
  };

  if (isLoading) {
    return <p className="text-center text-gray-600">Loading...</p>;
  }

  if (!sliderData) {
    return <p className="text-center text-gray-600">No data available.</p>;
  }

  return (
    <div className="mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-end justify-end">
        <Tooltip content="Edit">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center"
            onClick={handleEditModalOpen}
          >
            <Edit size={16} className="mr-2" />
            Edit
          </button>
        </Tooltip>
      </div>

      {/* Display Slider Details */}
      <div className="space-y-4">
        <div className="text-center w-28 h-28">
          <img
            src={`${MEDIA_URL}/${sliderData.logo}`}
            alt="Slider"
            className="w-full h-full object-cover rounded-md"
          />
        </div>
      </div>

      {/* Edit Slider Modal */}
      <Modal
        activeModal={state.isEditModalOpen}
        onClose={handleEditModalClose}
        title="Edit Slider"
        centered
        className="max-w-6xl"
      >
        <EditSlider
          onClose={handleEditModalClose}
          currentItem={state.currentItem}
        />
      </Modal>
    </div>
  );
};

export default Index;
