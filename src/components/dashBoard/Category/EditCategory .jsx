import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";
import {  useCategoryUpdate, useSingleCategoryData } from "@/hooks/api-mutation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// For editing, image is OPTIONAL
const formSchema = z.object({
  name: z.string().min(1, "Category name is required"),
  image: z.any().optional(),
});

const EditCategory = () => {
  const { slug } = useParams();
  const [preview, setPreview] = useState(null); // image preview
  const [oldImage, setOldImage] = useState(null); // store existing image
  const { data, isLoading, isError } = useSingleCategoryData(slug);
  const updateCategory = useCategoryUpdate(slug);
  const [categorySlug, setCategorySlug] = useState(slug);
  const navigate = useNavigate();
  console.log(data?.data?.image?.url);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  // Update slug if category data changes
  useEffect(() => {
    if (data?.data) {
      setCategorySlug(slug);
      setOldImage(data?.data?.image?.url); // Set the old image if it exists
      reset({ name: data?.data?.name, image: null }); // Reset form with current category data
    }
  }, [data, slug, reset]);

  const handlePreview = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values) => {
    try {
      // If the image is not selected, keep the old image value
      const updatedValues = {
        ...values,
        slug: categorySlug,
        image: values.image || oldImage, // Keep old image if new image is not provided
      };
      const response = await updateCategory.mutateAsync(updatedValues);
      reset({ name: response.data.name, image: null });
      toast.success("Category Updated Successfully!");
      navigate(`/all-categories`);
    } catch (error) {
      toast.error("Failed to update category. Please try again.");
      console.error("Error updating category:", error);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading category data.</div>;

  return (
    <div className="container mx-auto py-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-md shadow-lg"
      >
        <h3 className="text-2xl font-semibold mb-6">Edit Category</h3>

        {/* Category Name */}
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">
            Category Name
          </label>
          <input
            {...register("name")}
            placeholder="Enter category name"
            className="w-full p-3 border-2 border-gray-300 rounded-md"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Category Image */}
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">
            Category Image
          </label>
          <input
            type="file"
            {...register("image")}
            onChange={handlePreview}
            className="w-full p-3 border-2 border-gray-300 rounded-md"
          />
        </div>

        {/* Image Preview */}
        {preview ? (
          <div className="mb-4">
            <h4 className="text-md font-semibold">Image Preview:</h4>
            <img
              src={preview}
              alt="Preview"
              className="w-40 h-40 object-cover border-2 border-gray-300 rounded-md mt-2"
            />
          </div>
        ) : oldImage ? (
          <div className="mb-4">
            <h4 className="text-md font-semibold">Existing Image:</h4>
            <img
              src={oldImage}
              alt="Existing Category"
              className="w-40 h-40 object-cover border-2 border-gray-300 rounded-md mt-2"
            />
          </div>
        ) : null}

        {/* Submit Button */}
        <div className="flex gap-4 items-center justify-end">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
          >
            Back
          </button>
          <button
            type="submit"
            className="text-white bg-blue-600 px-4 py-2 rounded hover:scale-105 transition"
          >
            Update Category
          </button>
        </div>
      </form>

      {/* Toast container for notifications */}
      <ToastContainer />
    </div>
  );
};

export default EditCategory;
