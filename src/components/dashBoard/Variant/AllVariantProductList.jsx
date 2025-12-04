import React, { useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { useNavigate } from "react-router-dom";
import DeleteModal from "@/helperComponent/deleteModal";

import {
 
  useAllVariantProductData,
  useVariantDelete,
  
} from "@/hooks/api-mutation";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BannerListSkeleton from "@/Skeleton/BannerListSkeleton";
import ErrorComponent from "@/Skeleton/ErrorComponent";

const AllVariantProductList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [variantToDelete, setVariantToDelete] = useState(null);

  const navigate = useNavigate();
  const { data, isLoading, error, refetch } = useAllVariantProductData();
  const deleteVariant = useVariantDelete();
 

  const columnStyles = {
    product: "flex-[2] min-w-[100px] ",
    variantName: "flex-[2] min-w-[140px] truncate",
    size: "flex-1 min-w-[100px] truncate",
    color: "flex-1 min-w-[100px] truncate",
    price: "flex-1 min-w-[100px] text-center",
    stock: "flex-1 min-w-[80px] text-center",
    createdAt: "flex-[2] min-w-[150px] truncate",
    actions:
      "flex-[2] text-right pl-[10px] flex justify-end gap-2 min-w-[140px]",
  };

  if (isLoading) {
    return <BannerListSkeleton columnStyles={columnStyles} />;
  }

  if (error) {
    return (
      <div className="h-[80vh] flex justify-center items-center">
        <ErrorComponent
          message="There was an error loading Variant Products."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const handleEdit = (row) => {
    navigate(`/edit-variants/${row.slug}`);
  };

  const handleDeleteClick = (id) => {
    setVariantToDelete(id);
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      const res = await deleteVariant.mutateAsync(variantToDelete);

      if (res?.status === "OK") {
        toast.success("Variant Product Deleted Successfully!");
      }
    } catch (err) {
      toast.error("Failed to delete variant product.");
    }

    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="h-[90vh] overflow-hidden">
      <div className="py-4 px-4">
        <h3 className="text-lg font-semibold">All Variant Products</h3>
      </div>

      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.product}>Product</div>
        <div className={columnStyles.variantName}>Variant Name</div>
        <div className={columnStyles.size}>Size</div>
        <div className={columnStyles.color}>Color</div>
        <div className={columnStyles.price}>Price</div>
        <div className={columnStyles.stock}>Stock</div>
        <div className={columnStyles.createdAt}>Created At</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      {/* List */}
      <Virtuoso
        data={data?.data}
        itemContent={(index, row) => (
          <div
            key={row._id}
            className="flex items-center p-2.5 border-b border-gray-300 gap-[30px]"
          >
            <div className={columnStyles.product}>
              <img src={row.image?.[0]?.url} alt="variant image" />
            </div>

            <div className={columnStyles.variantName}>{row.variantName}</div>

            <div className={columnStyles.size}>{row.size || "-"}</div>

            <div className={columnStyles.color}>{row.color || "-"}</div>

            <div className={columnStyles.price}>{row.retailPrice}</div>

            <div className={columnStyles.stock}>{row.stockVariant}</div>

            <div className={columnStyles.createdAt}>{row.createdAt}</div>

            <div className={columnStyles.actions}>
              <button
                onClick={() => handleEdit(row)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDeleteClick(row.slug)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-3 rounded"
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
        bannerSlug={variantToDelete}
      />
    </div>
  );
};

export default AllVariantProductList;
