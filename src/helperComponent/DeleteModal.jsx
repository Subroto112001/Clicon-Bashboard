import React from "react";

const DeleteModal = ({ isOpen, onClose, onConfirm, bannerSlug, isLoading }) => {
  if (!isOpen) return null; // Don't render if modal isn't open

  return (
    <div className="fixed inset-0 bg-[#0000007a]  flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-xs w-full">
        <h2 className="text-xl font-semibold mb-4">
          Are you sure you want to delete this banner?
        </h2>
        <div className="flex justify-center gap-8">
          <button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-700 text-white py-2 px-4 rounded cursor-pointer"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(bannerSlug)}
            className="bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
