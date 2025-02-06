import React, { useState, useEffect } from "react";
import DataTable from "../../components/ui/DataTable";
import { Edit, Trash } from "lucide-react";
import { useGetApiQuery } from "../../store/slices/commonSlice";
import Modal from "../../components/ui/Modal";
import { useNavigate } from "react-router-dom";
import Tooltip from "@/components/ui/Tooltip";
import UpdateSlider from "./UpdateSlider";

const HeroSlider = () => {
  const navigate = useNavigate();
  const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

  const [state, setState] = useState({
    page: 1,
    pageSize: 10,
    search: "",
    debouncedSearch: "",
    isModalOpen: false,
    isEditMode: false,
    currentItem: null,
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    data: sliderData,
    isLoading,
    refetch,
  } = useGetApiQuery({
    url: `admin/slider-list`,
  });

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setState((prev) => ({ ...prev, debouncedSearch: state.search }));
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [state.search]);

  const handleModalOpen = (editMode = false, item = null) => {
    setState((prev) => ({
      ...prev,
      isModalOpen: true,
      isEditMode: editMode,
      currentItem: item,
    }));
  };

  const handleModalClose = () => {
    setState((prev) => ({ ...prev, isModalOpen: false }));
  };

  const handleDeleteClick = (item) => {
    setState((prev) => ({ ...prev, currentItem: item }));
    setShowDeleteModal(true);
  };

  return (
    <>
      <DataTable
        title="Home Cover List"
        columns={[
          {
            Header: "Image",
            accessor: "image",
            Cell: ({ row }) => {
              return (
                <div className="flex items-center justify-center">
                  <img
                    src={`${MEDIA_URL}/${row.original.image}`}
                    alt="Slider"
                    className="w-28 h-14 object-cover rounded-md"
                  />
                </div>
              );
            },
          },
          {
            Header: "Title",
            accessor: "title",
            Cell: ({ row }) => (
              <p className="text-[#4A5568] text-sm text-center font-medium">
                {row.original.title}
              </p>
            ),
          },
          {
            Header: "Status",
            accessor: "is_active",
            Cell: ({ value }) => (
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  value
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {value ? "Active" : "Inactive"}
              </span>
            ),
          },
          {
            Header: "Action",
            accessor: "id",
            Cell: ({ value, row }) => (
              <div className="flex space-x-2 justify-center">
                <Tooltip content="Edit">
                  <button
                    className="bg-white shadow-lg hover:bg-blue-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
                    onClick={() => handleModalOpen(true, row.original)}
                  >
                    <Edit size={16} />
                  </button>
                </Tooltip>

                <Tooltip content="Delete">
                  <button
                    className="bg-white shadow-lg hover:bg-blue-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
                    onClick={() => handleDeleteClick(row.original)}
                  >
                    <Trash size={16} />
                  </button>
                </Tooltip>
              </div>
            ),
          },
        ]}
        data={sliderData || []}
        fetchData={refetch}
        loading={isLoading}
        totalPages={1} // Update if pagination is added
        currentPage={1} // Update if pagination is added
        pageSize={state.pageSize}
        onPageChange={(page) => setState((prev) => ({ ...prev, page }))}
        buttonLabel="Add Home Cover"
        onButtonClick={() => handleModalOpen(false)}
      />

      <Modal
        activeModal={state.isModalOpen}
        onClose={handleModalClose}
        title={state.isEditMode ? "Edit Slider" : "Add Slider"}
        centered
        className="max-w-3xl"
      >
        <UpdateSlider
          onClose={handleModalClose}
          isEditMode={state.isEditMode}
          currentItem={state.currentItem}
        />
      </Modal>
    </>
  );
};

export default HeroSlider;
