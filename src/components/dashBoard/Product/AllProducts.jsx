import React, { useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { useNavigate } from "react-router-dom";
import DeleteModal from "@/helperComponent/deleteModal";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ErrorComponent from "@/Skeleton/ErrorComponent";
import { useProductDelete, useProductsData } from "@/hooks/api-mutation";
import BannerListSkeleton from "@/Skeleton/BannerListSkeleton";

const AllProducts = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // NEW STATE → Which variant type to show
  const [variantFilter, setVariantFilter] = useState("single");

  const navigate = useNavigate();

  // Fetching Data
  const { data, isLoading, error, refetch } = useProductsData(variantFilter);
  const deleteProduct = useProductDelete();

  const columnStyles = {
    title: "w-[20%] truncate",
    image: "w-[15%] flex",
    retailPrice: "w-[15%] truncate font-medium",
    category: "w-[20%] text-center truncate",
    stock: "w-[15%] text-center",
    actions: "w-[15%] flex justify-end gap-2",
  };

  const stockStatusColor = {
    inStock: "bg-[#edf7ed] text-[#1e6f2b]",
    outOfStock: "bg-[#fdecea] text-[#b9201a]",
    lowStock: "bg-[#fff4e5] text-[#b46b00]",
  };

  const getStockStatus = (quantity) => {
    if (quantity === 0) return "outOfStock";
    if (quantity < 5) return "lowStock";
    return "inStock";
  };

  if (isLoading) {
    return <BannerListSkeleton columnStyles={columnStyles} />;
  }

  if (error) {
    return (
      <div className="h-[90vh] flex justify-center items-center m-auto overflow-hidden">
        <ErrorComponent
          message="There was an error loading the products."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const handleEdit = (row) => {
    navigate(`/edit-products/${row.slug}`);
  };

  const handleDeleteClick = (slug) => {
    setProductToDelete(slug);
    setIsModalOpen(true);
  };

  const handleDelete = async (slug) => {
    try {
      const confirmDelete = await deleteProduct.mutateAsync(slug);
      if (confirmDelete.status === "OK") {
        toast.success("Product Deleted Successfully!");
        refetch();
      }
    } catch (error) {
      toast.error("Failed to delete product.");
      console.error("Error deleting product:", error);
    }
    setIsModalOpen(false);
  };
console.log(data?.data);
  return (
    <div className="h-[85vh] m-auto overflow-hidden">
      {/* 🔥 FILTER BUTTONS */}
      <div className="flex items-center justify-end gap-4 py-4 px-5 bg-[#f9f9f9] border-b">
        <button
          onClick={() => setVariantFilter("single")}
          className={`px-4 py-2 rounded font-semibold border 
            ${
              variantFilter === "single"
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600"
            }
          `}
        >
          Single Variant
        </button>

        <button
          onClick={() => setVariantFilter("multi")}
          className={`px-4 py-2 rounded font-semibold border 
            ${
              variantFilter === "multi"
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600"
            }
          `}
        >
          Multi Variant
        </button>
      </div>

      {/* Header */}
      <div className="flex items-center p-5 border-b-2 border-gray-300 font-semibold bg-[#f9f9f9] gap-[30px]">
        <div className={columnStyles.title}>Product Name</div>
        <div className={columnStyles.image}>Image</div>
        <div className={columnStyles.price}>Price</div>
        <div className={columnStyles.category}>Category</div>
        <div className={columnStyles.category}>Variant</div>
        <div className={columnStyles.stock}>Status</div>
        <div className={columnStyles.actions}>Actions</div>
      </div>

      <div className="w-full h-[80vh]">
        <Virtuoso
          data={data?.data}
          style={{ height: "100%", width: "100%" }}
          className="[&::-webkit-scrollbar]:hidden"
          itemContent={(index, row) => {
            const status = getStockStatus(row.stockQuantity || 0);
            return (
              <div
                key={index}
                className="flex items-center p-5 border-b border-gray-300 gap-[30px]"
              >
                <div className={`${columnStyles.title}`} title={row.name}>
                  {row.name}
                </div>

                <div className={columnStyles.image}>
                  {row.variantType == "MultipleVariant" ? (
                    <img
                      src={row?.variant?.image[0]?.url}
                      alt={row.name}
                      className="w-16 h-16 object-cover rounded border border-gray-200"
                    />
                  ) : (
                    <img
                      src={row.image?.[0]?.url}
                      alt={row.name}
                      className="w-16 h-16 object-cover rounded border border-gray-200"
                    />
                  )}
                </div>

                <div className={columnStyles.retailPrice}>
                  ${row.retailPrice}
                </div>

                <div className={columnStyles.category}>
                  {row.category?.name || "N/A"}
                </div>

                <div className={columnStyles.category}>
                  {row.variantType || "N/A"}
                </div>

                <div className={columnStyles.stock}>
                  <span
                    className={`px-2 py-1 rounded-[12px] font-semibold text-[12px] ${stockStatusColor[status]}`}
                  >
                    {row.stock}
                  </span>
                </div>

                <div className={columnStyles.actions}>
                  <button
                    onClick={() => handleEdit(row)}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteClick(row.slug)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-3 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          }}
        />
      </div>

      <DeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        bannerSlug={productToDelete}
      />
    </div>
  );
};

export default AllProducts;
