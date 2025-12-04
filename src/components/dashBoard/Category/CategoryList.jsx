import DeleteModal from "@/helperComponent/deleteModal";
import { useCategoryData, useCategoryDelete } from "@/hooks/api-mutation";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Virtuoso } from "react-virtuoso";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CategoryList = () => {
  const navigate = useNavigate();
  const { data, isLoading, error } = useCategoryData();
  const deleteCategoryMutation = useCategoryDelete();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const columnStyles = {
    serial: "w-[60px] text-center flex justify-center",
    name: "flex-[3] min-w-[160px] truncate",
    image: "flex-1 flex items-center justify-center",

    createdAt: "flex-[2] min-w-[120px] truncate text-center",
    actions:
      "flex-[2] text-right pl-[10px] flex justify-end gap-2 min-w-[140px]",
  };
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full bg-gray-100 bg-opacity-80">
        <div className="text-center px-4 sm:px-6">
          <div className="animate-spin h-16 w-16 sm:h-20 sm:w-20 border-8 border-dashed border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-700 font-semibold text-base sm:text-lg">
            Loading, please wait...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[90vh] flex justify-center items-center m-auto overflow-hidden">
        <ErrorComponent
          message="There was an error loading the banners."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const handleEdit = (row) => {
    navigate(`/update-Categories/${row.slug}`);
  };

  const handleDeleteClick = (slug) => {
    setCategoryToDelete(slug);
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    setDeleteLoading(true);
    console.log("Deleting category:", row.slug);
    try {
      const confirmedelete = await deleteCategoryMutation.mutateAsync(row.slug);
      if (confirmedelete.status == "OK") {
        toast.success("Category Deleted Successfully!");
      }
      setDeleteLoading(false);
    } catch (error) {
      toast.error("Failed to delete category.");
      console.log("error from categorydelete : -", error);
      setDeleteLoading(false);
    }
    setIsModalOpen(false); // Close the modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the modal without deleting
  };
console.log(data?.data);
  return (
    <div className="w-[90%] h-[90vh] m-auto overflow-hidden">
      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.serial}>Serial</div>
        <div className={columnStyles.name}>Name</div>
        <div className={columnStyles.image}>Image</div>

        <div className={columnStyles.createdAt}>Created At</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      {/* Virtuoso List */}
      <Virtuoso
        data={data?.data}
        itemContent={(index, row) => (
          <div className="flex items-center p-2.5 border-b border-gray-300 gap-[30px]">
            {/* Serial */}
            <div className={columnStyles.serial}>{index + 1}</div>

            {/* Name */}
            <div className={`${columnStyles.name}`} title={row.name}>
              {row.name}
            </div>

            {/* Image */}
            <div className={columnStyles.image}>
              <img
                src={row.image.url}
                alt={row.name}
                className="w-20 h-15 object-cover rounded"
              />
            </div>

            {/* Created At */}
            <div className={`${columnStyles.createdAt}`} title={row.createdAt}>
              {row.createdAt}
            </div>

            {/* Actions */}
            <div className={columnStyles.actions}>
              <button
                onClick={() => handleEdit(row)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteClick(row)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
                aria-label={`Delete category ${row.id}`}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      />
      <DeleteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={handleDelete}
        bannerSlug={categoryToDelete}
        isLoading={deleteLoading}
      />
    </div>
  );
};

export default CategoryList;
