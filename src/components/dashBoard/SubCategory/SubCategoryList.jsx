import DeleteModal from "@/helperComponent/DeleteModal";
import {
  useAllSubCategories,
  useSubCategoryDelete,
} from "@/hooks/api-mutation";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Virtuoso } from "react-virtuoso";
import "react-toastify/dist/ReactToastify.css";
import ErrorComponent from "@/Skeleton/ErrorComponent";

const SubCategoryList = () => {
  const navigate = useNavigate();
  const priorities = ["Low", "Medium", "High"];
  const { data, isLoading, isError, isPending } = useAllSubCategories();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subCategoryToDelete, setSubCategoryToDelete] = useState(null);

  const deleteSubCategory = useSubCategoryDelete();
  const columnStyles = {
    serial: "w-[60px] text-center flex justify-center",
    name: "flex-[2] min-w-[160px] truncate",
    categoryName: "flex-[2] min-w-[160px] truncate",
    createdAt: "flex-[2] min-w-[120px] truncate text-center",
    actions:
      "flex-[2] text-right pl-[10px] flex justify-end gap-2 min-w-[140px]",
  };
  const handleDeleteClick = (row) => {
    setSubCategoryToDelete(row.slug);
    setIsModalOpen(true); // Open delete confirmation modal
  };

  const handleDelete = async (slug) => {
    try {
      const confirmedDelete = await deleteSubCategory.mutateAsync(slug);

      if (confirmedDelete.status === "OK") {
        toast.success("Sub-Category Deleted Successfully!");
      }
    } catch (error) {
      toast.error("Failed to delete sub-category.");
      console.error("Error deleting sub-category:", error);
    }

    setIsModalOpen(false); // Close modal after deletion attempt
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close modal without deleting
  };

  if (isLoading ) {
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

  // Error state
  if (isError) {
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
 
    navigate(`/edit-subcategories/${row.slug}`);
  };
  return (
    <div className="w-[90%] h-[80vh] m-auto overflow-hidden">
      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.serial}>Serial</div>
        <div className={columnStyles.name}>Sub-Category Name</div>
        <div className={columnStyles.categoryName}>Category Name</div>
        <div className={columnStyles.createdAt}>Created At</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      {/* Virtuoso List */}
      <Virtuoso
        data={data?.data}
        itemContent={(index, row) => (
          <div
            className="flex items-center p-2.5 border-b border-gray-300 gap-[30px]"
            key={row.id}
          >
            {/* Serial */}
            <div className={columnStyles.serial}>{index + 1}</div>

            {/* Sub-Category Name */}
            <div className={`${columnStyles.name}`} title={row.name}>
              {row.name}
            </div>

            {/* Category Name */}
            <div
              className={`${columnStyles.categoryName.name}`}
              title={row.categoryName}
            >
              {row?.category?.name}
            </div>
            {/* Created At */}
            <div className={`${columnStyles.createdAt}`} title={row.createdAt}>
              {row.createdAt}
            </div>

            {/* Actions */}
            <div className={columnStyles.actions}>
              <button
                onClick={() => {
                  handleEdit(row);
                }}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteClick(row)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
                aria-label={`Delete sub-category ${row.id}`}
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
        isLoading={isLoading}
        bannerSlug={subCategoryToDelete}
      />
    </div>
  );
};

export default SubCategoryList;
