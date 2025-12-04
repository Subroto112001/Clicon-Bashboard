import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useCategoryData, useCreateSubCategory } from "@/hooks/api-mutation";

const formSchema = z.object({
  name: z.string().min(1, "Sub-category name is required"),
  category: z.string().min(1, "Category is required"),
});

const CreateSubCategory = () => {
  const { data, isLoading, isError, isPending } = useCategoryData();
  
  const navigate = useNavigate();
  const createSubcategory = useCreateSubCategory();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values) => {
    try {
      const response = await createSubcategory.mutateAsync(values);
      if (response.status === "OK") {
        navigate("/all-subcategories");
        toast.success(response.message);
        reset();
      }
    } catch (error) {
       reset();
      toast.error(
        error.response.data.message || "Failed to create sub-category"
      );
      console.log("Error:-", error.response.data.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
            {/* Sub-category name */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">
                Sub-Category Name
              </label>
              <input
                {...register("name")}
                placeholder="Enter sub-category name"
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Category dropdown */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">Category</label>

              <select
                {...register("category")}
                className="w-full p-3 border-2 border-gray-400 rounded-md bg-white focus:outline-none focus:border-blue-500 transition-colors"
                defaultValue=""
                disabled={isLoading} // Disable dropdown while loading
              >
                <option value="" disabled>
                  {isLoading ? "Loading categories..." : "Select a category"}
                </option>

                {/* Safely map over data assuming axios response structure */}
                {data?.data?.map((category) => (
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

            {/* Submit Button */}
            <div className="flex gap-5 items-center justify-end">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="text-white bg-black px-4 py-2 rounded cursor-pointer hover:scale-105 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-white bg-black px-4 py-2 cursor-pointer rounded hover:scale-105 transition"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateSubCategory;
