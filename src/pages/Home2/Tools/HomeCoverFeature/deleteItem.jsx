import React from "react";

const DeleteItem = ({
  onClose,
  onConfirm,
  isLoading,
  currentItem,
  mediaUrl,
}) => {
  return (
    <div className="p-6 flex flex-col items-center">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Are you sure you want to <span className="text-red-600">Delete</span>{" "}
          this Item ?
        </h2>
      </div>
      {currentItem?.image && (
        <img
          src={`${mediaUrl}/${currentItem.image}`}
          alt="Slider"
          className="w-full h-40 object-cover rounded-md mb-4"
        />
      )}
      <div>
        <p className="text-gray-600 text-sm mb-6">
          This action cannot be undone. The slider will be permanently removed.
        </p>
      </div>
      <div className="flex justify-center space-x-4 mt-4">
        <button
          onClick={onClose}
          className="bg-gray-100 text-blue-600 px-6 py-2 font-semibold rounded-md"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className={`px-6 py-2 font-semibold rounded-md ${
            isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
          disabled={isLoading}
        >
          {isLoading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
};

export default DeleteItem;
