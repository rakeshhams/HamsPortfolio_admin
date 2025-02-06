import React, { useState } from "react";
import DataTable from "@/components/ui/DataTable";
import { Edit, Trash } from "lucide-react";
import {
  useGetApiQuery,
  useDeleteApiMutation,
} from "@/store/slices/commonSlice";
import Modal from "@/components/ui/Modal";
import { useNavigate } from "react-router-dom";
import Tooltip from "@/components/ui/Tooltip";
import CreateSlider from "./create";
import EditSlider from "./edit";
import DeleteItem from "./deleteItem";
import { toast } from "react-toastify";

const Index = () => {
  const navigate = useNavigate();
  const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

  const [state, setState] = useState({
    page: 1,
    pageSize: 10,
    search: "",
    debouncedSearch: "",
    isCreateModalOpen: false,
    isEditModalOpen: false,
    isDeleteModalOpen: false,
    currentItem: null,
  });

  const [deleteApi, { isLoading: isDeleting }] = useDeleteApiMutation();

  const {
    data: sliderData,
    isLoading,
    refetch,
  } = useGetApiQuery({
    url: `admin/slider-list`,
  });

  const handleCreateModalOpen = () => {
    setState((prev) => ({
      ...prev,
      isCreateModalOpen: true,
    }));
  };

  const handleCreateModalClose = () => {
    setState((prev) => ({ ...prev, isCreateModalOpen: false }));
  };

  const handleEditModalOpen = (item) => {
    setState((prev) => ({
      ...prev,
      isEditModalOpen: true,
      currentItem: item,
    }));
  };

  const handleEditModalClose = () => {
    setState((prev) => ({
      ...prev,
      isEditModalOpen: false,
      currentItem: null,
    }));
  };

  const handleDeleteModalOpen = (item) => {
    setState((prev) => ({
      ...prev,
      isDeleteModalOpen: true,
      currentItem: item,
    }));
  };

  const handleDeleteModalClose = () => {
    setState((prev) => ({
      ...prev,
      isDeleteModalOpen: false,
      currentItem: null,
    }));
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteApi({
        end_point: `admin/delete-slider/${state.currentItem.id}`,
        body: {},
      }).unwrap();
      toast.success("Slider deleted successfully!");
      refetch();
      handleDeleteModalClose();
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete the slider.");
    }
  };

  return (
    <>
      <DataTable
        title="Home Cover List"
        columns={[
          {
            Header: "Image",
            accessor: "image",
            Cell: ({ row }) => (
              <div className="flex items-center justify-center">
                <img
                  src={`${MEDIA_URL}/${row.original.image}`}
                  alt="Slider"
                  className="w-28 h-14 object-cover rounded-md"
                />
              </div>
            ),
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
                    onClick={() => handleEditModalOpen(row.original)}
                  >
                    <Edit size={16} />
                  </button>
                </Tooltip>

                <Tooltip content="Delete">
                  <button
                    className="bg-white shadow-lg hover:bg-red-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
                    onClick={() => handleDeleteModalOpen(row.original)}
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
        totalPages={1}
        currentPage={1}
        pageSize={state.pageSize}
        onPageChange={(page) => setState((prev) => ({ ...prev, page }))}
        buttonLabel="Add Home Cover"
        onButtonClick={handleCreateModalOpen}
      />

      {/* Create Slider Modal */}
      <Modal
        activeModal={state.isCreateModalOpen}
        onClose={handleCreateModalClose}
        title="Create"
        centered
        className="max-w-6xl"
      >
        <CreateSlider onClose={handleCreateModalClose} />
      </Modal>

      {/* Edit Slider Modal */}
      <Modal
        activeModal={state.isEditModalOpen}
        onClose={handleEditModalClose}
        title="Edit"
        centered
        className="max-w-6xl"
      >
        <EditSlider
          onClose={handleEditModalClose}
          currentItem={state.currentItem}
        />
      </Modal>

      {/* Delete Confirmation Modal */}

      <Modal
        activeModal={state.isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        title="Delete"
        centered
        className="max-w-xl"
      >
        <DeleteItem
          onClose={handleDeleteModalClose}
          onConfirm={handleDeleteConfirm}
          isLoading={isDeleting}
          currentItem={state.currentItem}
          mediaUrl={MEDIA_URL}
        />
      </Modal>
    </>
  );
};

export default Index;

// import React, { useState } from "react";
// import DataTable from "@/components/ui/DataTable";
// import { Edit, Trash } from "lucide-react";
// import {
//   useGetApiQuery
// } from "@/store/slices/commonSlice";
// import Modal from "@/components/ui/Modal";
// import { useNavigate } from "react-router-dom";
// import Tooltip from "@/components/ui/Tooltip";
// import CreateSlider from "./create";
// import EditSlider from "./edit";
// import DeleteItem from "./deleteItem";

// const Index = () => {
//   const navigate = useNavigate();
//   const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

//   const [state, setState] = useState({
//     page: 1,
//     pageSize: 10,
//     search: "",
//     debouncedSearch: "",
//     isCreateModalOpen: false,
//     isEditModalOpen: false,
//     currentItem: null,
//   });

//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   const {
//     data: sliderData,
//     isLoading,
//     refetch,
//   } = useGetApiQuery({
//     url: `admin/slider-list`,
//   });

//   const handleCreateModalOpen = () => {
//     setState((prev) => ({
//       ...prev,
//       isCreateModalOpen: true,
//     }));
//   };

//   const handleCreateModalClose = () => {
//     setState((prev) => ({ ...prev, isCreateModalOpen: false }));
//   };

//   const handleEditModalOpen = (item) => {
//     setState((prev) => ({
//       ...prev,
//       isEditModalOpen: true,
//       currentItem: item,
//     }));
//   };

//   const handleEditModalClose = () => {
//     setState((prev) => ({
//       ...prev,
//       isEditModalOpen: false,
//       currentItem: null,
//     }));
//   };

//   const handleDeleteClick = (item) => {
//     setState((prev) => ({ ...prev, currentItem: item }));
//     setShowDeleteModal(true);
//   };

//   return (
//     <>
//       <DataTable
//         title="Home Cover List"
//         columns={[
//           {
//             Header: "Image",
//             accessor: "image",
//             Cell: ({ row }) => (
//               <div className="flex items-center justify-center">
//                 <img
//                   src={`${MEDIA_URL}/${row.original.image}`}
//                   alt="Slider"
//                   className="w-28 h-14 object-cover rounded-md"
//                 />
//               </div>
//             ),
//           },
//           {
//             Header: "Title",
//             accessor: "title",
//             Cell: ({ row }) => (
//               <p className="text-[#4A5568] text-sm text-center font-medium">
//                 {row.original.title}
//               </p>
//             ),
//           },
//           {
//             Header: "Status",
//             accessor: "is_active",
//             Cell: ({ value }) => (
//               <span
//                 className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                   value
//                     ? "bg-green-100 text-green-700"
//                     : "bg-red-100 text-red-700"
//                 }`}
//               >
//                 {value ? "Active" : "Inactive"}
//               </span>
//             ),
//           },
//           {
//             Header: "Action",
//             accessor: "id",
//             Cell: ({ value, row }) => (
//               <div className="flex space-x-2 justify-center">
//                 <Tooltip content="Edit">
//                   <button
//                     className="bg-white shadow-lg hover:bg-blue-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
//                     onClick={() => handleEditModalOpen(row.original)}
//                   >
//                     <Edit size={16} />
//                   </button>
//                 </Tooltip>

//                 <Tooltip content="Delete">
//                   <button
//                     className="bg-white shadow-lg hover:bg-blue-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
//                     onClick={() => handleDeleteClick(row.original)}
//                   >
//                     <Trash size={16} />
//                   </button>
//                 </Tooltip>
//               </div>
//             ),
//           },
//         ]}
//         data={sliderData || []}
//         fetchData={refetch}
//         loading={isLoading}
//         totalPages={1}
//         currentPage={1}
//         pageSize={state.pageSize}
//         onPageChange={(page) => setState((prev) => ({ ...prev, page }))}
//         buttonLabel="Add Home Cover"
//         onButtonClick={handleCreateModalOpen}
//       />

//       {/* Create Slider Modal */}
//       <Modal
//         activeModal={state.isCreateModalOpen}
//         onClose={handleCreateModalClose}
//         title="Add Slider"
//         centered
//         className="max-w-6xl"
//       >
//         <CreateSlider onClose={handleCreateModalClose} />
//       </Modal>

//       {/* Edit Slider Modal */}
//       <Modal
//         activeModal={state.isEditModalOpen}
//         onClose={handleEditModalClose}
//         title="Edit Slider"
//         centered
//         className="max-w-6xl"
//       >
//         <EditSlider
//           onClose={handleEditModalClose}
//           currentItem={state.currentItem}
//         />
//       </Modal>
//     </>
//   );
// };

// export default Index;
