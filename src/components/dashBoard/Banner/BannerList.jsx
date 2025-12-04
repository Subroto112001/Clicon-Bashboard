import { useBannerData, useBannerDelete } from "@/hooks/api-mutation";
import { api } from "@/lib/axios";
import BannerListSkeleton from "@/Skeleton/BannerListSkeleton";
import ErrorComponent from "@/Skeleton/ErrorComponent";
import React, { useEffect, useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { useNavigate } from "react-router-dom"; // Add this import
import DeleteModal from "@/helperComponent/deleteModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BannerList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState(null);
  const navigate = useNavigate();
  const { data, isLoading, error, refetch } = useBannerData();
  const deleteBanner = useBannerDelete();
  const columnStyles = {
    title: "flex-[2] min-w-[140px] truncate",
    image: "flex-1 flex items-center",
    link: "flex-[2] min-w-[100px] truncate",
    description: "flex-[3] min-w-[240px] truncate",
    priority: "flex-1 text-center min-w-[80px]",
    createdAt: "flex-[2] min-w-[120px] truncate",
    actions:
      "flex-[2] text-right pl-[10px] flex justify-end gap-2 min-w-[140px]",
  };

  const priorityColor = {
    High: "bg-[#fdecea] text-[#b9201a]",
    Medium: "bg-[#fff4e5] text-[#b46b00]",
    Low: "bg-[#edf7ed] text-[#1e6f2b]",
  };

  if (isLoading) {
    return <BannerListSkeleton columnStyles={columnStyles} />;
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
    // Navigate to edit page with banner slug
    navigate(`/edit-banners/${row.slug}`);
  };

  const handleDeleteClick = (slug) => {
    setBannerToDelete(slug);
    setIsModalOpen(true);
  };

  const handleDelete = async (slug) => {
    console.log("Deleting banner:", slug);
    try {
      const confirmedelete = await deleteBanner.mutateAsync(slug);

      if (confirmedelete.status == "OK") {
        toast.success("Banner Deleted Successfully!");
      }
    } catch (error) {
      toast.error("Failed to delete banner.");
      console.error("Error deleting banner:", error);
    }
    setIsModalOpen(false); // Close the modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // Close the modal without deleting
  };
  return (
    <div className="h-[90vh] m-auto overflow-hidden">
      <div className="py-4 px-4">
        <h3 className="text-lg font-semibold">Banners Item</h3>
      </div>
      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.title}>Title</div>
        <div className={columnStyles.image}>Image</div>
        <div className={columnStyles.link}>Target Link</div>
        <div className={columnStyles.description}>Description</div>
        <div className={columnStyles.priority}>Priority</div>
        <div className={columnStyles.createdAt}>Created At</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      {/* Virtuoso List */}
      <Virtuoso
        data={data?.data}
        itemContent={(index, row) => (
          <div
            key={index}
            className="flex items-center p-2.5 border-b border-gray-300 gap-[30px]"
          >
            <div className={`${columnStyles.title}`} title={row.title}>
              {row.title}
            </div>

            <div className={columnStyles.image}>
              <img
                src={row.image.url}
                alt={row.title}
                className="w-20 h-15 object-cover rounded"
              />
            </div>

            <div className={`${columnStyles.link}`} title={row.link}>
              <a
                href={row.targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0366d6] no-underline hover:underline truncate block"
              >
                {row.targetUrl}
              </a>
            </div>

            <div
              className={`${columnStyles.description}`}
              title={row.description}
            >
              {row.description}
            </div>

            <div className={columnStyles.priority}>
              <span
                className={`px-2 py-1 rounded-[12px] font-semibold text-[12px] ${
                  priorityColor[row.priority]
                }`}
              >
                {row.priority}
              </span>
            </div>

            <div className={`${columnStyles.createdAt}`} title={row.createdAt}>
              {row.createdAt}
            </div>

            <div className={columnStyles.actions}>
              <button
                onClick={() => handleEdit(row)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
                aria-label={`Edit banner ${row.slug}`}
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteClick(row.slug)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-3 rounded transition-colors duration-150 cursor-pointer focus:outline-none"
                aria-label={`Delete banner ${row.slug}`}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      />
      {/* Delete Modal */}
      <DeleteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={handleDelete}
        bannerSlug={bannerToDelete}
      />
    </div>
  );
};

export default BannerList;
