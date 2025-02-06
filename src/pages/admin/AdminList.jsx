import React, { useState, useEffect } from "react";
import DataTable from "../../components/ui/DataTable";
import { Edit, Trash,Eye } from "lucide-react";
import { useGetApiQuery } from "../../store/slices/commonSlice";
import Modal from "../../components/ui/Modal";
import defaultUser from "@/assets/Images/defaulimageUser.png";
import UpdateAdmin from "./UpdateAdmin";
// import UserDelete from "../teacher/UserDelete";
import { useNavigate } from "react-router-dom";
import Tooltip from "@/components/ui/Tooltip";
const AdminList = () => {
    const navigate = useNavigate();
  
  const [state, setState] = useState({
    page: 1,
    pageSize: 10,
    search: "",
    debouncedSearch: "",
    isModalOpen: false,
    isEditMode: false,
    currentItem: null,
  });
  // const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    data: teachersData,
    isLoading,
    refetch,
  } = useGetApiQuery({
    url: `user-management/?admin=true&page=${state.page}&page_size=${state.pageSize}&search=${state.debouncedSearch}`,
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
    // setShowDeleteModal(true);
  };
  const handleViewClick = (id) => {
    navigate(`/profile-details/${id}`);
  };
  const totalPages = teachersData?.total_pages || 1;
  const currentPage = teachersData?.current_page || 1;

  return (
    <>
      <DataTable
        title="Admin List"
        columns={[
       
          {
            Header: "Teacher name & Designation",
            accessor: "full_name",
            Cell: ({ row }) => (
              <div className="flex items-center justify-start space-x-3">
                <img
                  src={row.original.profile_url || defaultUser}
                  alt="Profile"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                <p className="text-[#4A5568] text-sm text-start">
                    {row.original.full_name}
                  </p>
                  <p className="text-gray-500 text-sm text-start">
                    {row.original.designation}
                  </p>
                </div>
              </div>
            ),
          },
          {
            Header: "User Role",
            accessor: "user_role",
          },
          {
            Header: "Email Address",
            accessor: "email",
          },
          {
            Header: "School Name",
            accessor: "school_name",
          },
          {
            Header: "Phone Number",
            accessor: "phone_number",
            Cell: ({ value }) => {
              if (!value || value === "null") {
                return "N/A";
              }
              return value;
            },
          },                 
          {
            Header: "Video Count",
            accessor: "video_count",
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
                <Tooltip content="View">
                <button
                  className="bg-white shadow-lg hover:bg-blue-500 hover:text-white text-[#94A3B8] font-bold py-2 px-2 rounded-lg border border-[#D0D0D0] hover:border-none"
                  onClick={() => handleViewClick(row.original.id)}
                >
                  <Eye size={16} />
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
        data={teachersData?.results || []}
        fetchData={refetch}
        loading={isLoading}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSize={state.pageSize}
        onPageChange={(page) => setState((prev) => ({ ...prev, page }))}
        // onSearch={(search) => setState((prev) => ({ ...prev, search }))}
        onButtonClick={() => handleModalOpen(false)}
      />

      <Modal
        activeModal={state.isModalOpen}
        onClose={handleModalClose}
        title={state.isEditMode ? "Edit Slider" : "Add Slider"}
        centered
        className="max-w-3xl"
      >
        <UpdateAdmin
          onClose={handleModalClose}
          isEditMode={state.isEditMode}
          currentItem={state.currentItem}
        />
      </Modal>

      {/* <UserDelete
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
        currentItem={state.currentItem}
      /> */}
    </>
  );
};

export default AdminList;
