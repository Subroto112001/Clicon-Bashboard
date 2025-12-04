import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useCreateCategory } from "@/hooks/api-mutation";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
const formSchema = z.object({
  name: z.string().min(1, "Category name is required"),
  image: z.any().refine((file) => file?.length === 1, "Image is required"),
});

const CreateCategory = () => {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const createCategoryMutation = useCreateCategory();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const handlePreview = (e) => {
    const file = e.target.files[0];
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values) => {
    setLoading(true)
    try {
      const response = await createCategoryMutation.mutateAsync(values);
      if (response.status === "OK") {
        toast.success(response.message);
        setLoading(false);
        navigate(`/all-categories`);
      }
    } catch (error) {
      console.error("Error creating category:", error);

      toast.error("Failed to create Category. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
            {/* Category name */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">Category Name</label>
              <input
                {...register("name")}
                placeholder="Enter category name"
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Category image */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">
                Category Image
              </label>
              <input
                type="file"
                {...register("image")}
                onChange={handlePreview}
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image.message}</p>
              )}
            </div>

            {/* Preview */}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-40 h-40 object-cover border rounded-md mt-3"
              />
            )}

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={createCategoryMutation.isPending}
                className={`text-white bg-black px-4 py-2 rounded transition flex items-center gap-2 ${
                  loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105"
                }`}
              >
                {loading ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
    </div>
  );
};

export default CreateCategory;
