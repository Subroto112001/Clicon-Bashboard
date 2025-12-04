import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";
import {
  useCategoryData,
  useSingleSubCategoryData,
  useSubCategoryUpdate,
} from "@/hooks/api-mutation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ErrorComponent from "@/Skeleton/ErrorComponent";

const formSchema = z.object({
  name: z.string().min(1, "Subcategory name is required"),
  category: z.string().min(1, "Category is required"),
});

const EditSubCategory = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Custom hooks for data fetching and mutation
  const updateSubcategory = useSubCategoryUpdate(slug);
  const { data, isLoading, error } = useSingleSubCategoryData(slug);
  const { data: categoryData, isLoading: categoryLoading } = useCategoryData();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });


  useEffect(() => {
    if (data?.data) {
      reset({
        name: data.data.name,
        category: data.data.category?._id || "",
      });
    }
  }, [data, reset]);

  const onSubmit = async (values) => {
    try {
      const response = await updateSubcategory.mutateAsync(values);
      console.log("Subcategory updated successfully");
      if (response.status == "OK") {
        navigate("/all-subcategories");
        toast.success(response.message);
      }
    } catch (error) {
      console.error("Failed to Update Subcategory", error);
      toast.error(
        error.response?.data?.message || "Failed to update subcategory"
      );
    }
  };

  // Loading state
  if (isLoading || categoryLoading) {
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

  // Not found state
  if (!data?.data) {
    return <div className="p-4 text-orange-600">Subcategory not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-semibold">Edit Subcategory</h3>

            {/* Subcategory Name */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-base font-semibold">
                Subcategory Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register("name")}
                placeholder="Enter subcategory name"
                className="w-full p-3 border-2 border-gray-300 rounded-md focus:border-blue-500 focus:outline-none"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-base font-semibold">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register("category")}
                className="w-full p-3 border-2 border-gray-300 rounded-md bg-white focus:border-blue-500 focus:outline-none"
              >
                <option value="">Select a Category</option>
                {categoryData?.data?.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm">
                  {errors.category.message}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 items-center justify-end mt-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updateSubcategory.isPending}
                className="text-white bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {updateSubcategory.isPending
                  ? "Updating..."
                  : "Update Subcategory"}
              </button>
            </div>

            {/* Error Message */}
            {updateSubcategory.isError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded text-red-600">
                Failed to update subcategory. Please try again.
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditSubCategory;
