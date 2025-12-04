import React, { useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useBrandData, useBrandDelete } from "@/hooks/api-mutation";
import DeleteModal from "@/helperComponent/DeleteModal";
import ErrorComponent from "@/Skeleton/ErrorComponent";
import BannerListSkeleton from "@/Skeleton/BannerListSkeleton";

const AllBrandList = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brandToDelete, setBrandToDelete] = useState(null);

  const { data, isLoading, error, refetch } = useBrandData();
const deleteBrand = useBrandDelete(brandToDelete);
  const columnStyles = {
    name: "flex-[2] min-w-[140px] truncate",
    slug: "flex-[2] min-w-[120px] truncate",
    image: "flex-1 flex items-center",
    createdAt: "flex-[2] min-w-[140px] truncate",
    updatedAt: "flex-[2] min-w-[140px] truncate",
    actions:
      "flex-[2] text-right pl-[10px] flex justify-end gap-2 min-w-[140px]",
  };

  if (isLoading) {
    return <BannerListSkeleton columnStyles={columnStyles} />;
  }

  if (error) {
    return (
      <div className="h-[85vh] flex justify-center items-center m-auto overflow-hidden">
        <ErrorComponent
          message="There was an error loading the brands."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const handleEdit = (row) => {
    navigate(`/edit-brands/${row.slug}`);
  };

  const handleDeleteClick = (slug) => {
    setBrandToDelete(slug);
    setIsModalOpen(true);
  };

  const handleDelete = async (slug) => {
    try {
      const confirmed = await deleteBrand.mutateAsync(slug);
      if (confirmed.status === "OK") {
        toast.success("Brand Deleted Successfully!");
      }
    } catch (err) {
      toast.error("Failed to delete brand.");
      console.error(err);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="h-[90vh] m-auto overflow-hidden">
      <div className="py-4 px-4">
        <h3 className="text-lg font-semibold">Brands List</h3>
      </div>

      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.name}>Brand Name</div>
        <div className={columnStyles.slug}>Slug</div>
        <div className={columnStyles.image}>Image</div>
        <div className={columnStyles.createdAt}>Created At</div>
        <div className={columnStyles.updatedAt}>Updated At</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      {/* Virtuoso virtual list */}
      <Virtuoso
        data={data?.data}
        itemContent={(index, row) => (
          <div
            key={index}
            className="flex items-center p-2.5 border-b border-gray-300 gap-[30px]"
          >
            <div className={columnStyles.name} title={row.name}>
              {row.name}
            </div>

            <div className={columnStyles.slug} title={row.slug}>
              {row.slug}
            </div>

            <div className={columnStyles.image}>
              <img
                src={row.image?.url}
                alt={row.name}
                className="w-20 h-15 object-cover rounded"
              />
            </div>

            <div className={columnStyles.createdAt} title={row.createdAt}>
              {row.createdAt}
            </div>

            <div className={columnStyles.updatedAt} title={row.updatedAt}>
              {row.updatedAt}
            </div>

            <div className={columnStyles.actions}>
              <button
                onClick={() => handleEdit(row)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded transition-colors duration-150"
              >
                Edit
              </button>

              <button
                onClick={() => handleDeleteClick(row.slug)}
                className="bg-red-500 hover:bg-red-700 text-white font-semibold py-2 px-3 rounded transition-colors duration-150"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      />

      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        bannerSlug={brandToDelete}
      />
    </div>
  );
};

export default AllBrandList;
