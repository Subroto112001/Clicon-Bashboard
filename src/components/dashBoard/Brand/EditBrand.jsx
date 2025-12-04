import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";
import { useBrandUpdate, useSingleBrandData } from "@/hooks/api-mutation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const formSchema = z.object({
  name: z.string().min(1, "Brand name is required"),
  image: z.any().optional(),
});

const EditBrand = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [oldImage, setOldImage] = useState(null); // store existing image
  const navigate = useNavigate();
  const { slug } = useParams();
  const { data, isLoading, isError } = useSingleBrandData(slug);
  const brandUpdate = useBrandUpdate(slug);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  // ================================
  // 🔹 Load existing brand data
  // ================================

  useEffect(() => {
    if (data?.data) {
      setImagePreview(data?.data?.image?.url);
      setOldImage(data?.data?.image?.url); // store existing image
      reset({
        name: data?.data?.name,
      });
    }
  }, [data, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const Response = await brandUpdate.mutateAsync({
        ...values,
        image: values.image || oldImage, // Keep old image if new image is not provided
        slug: slug,
      });
      if (Response.status === "OK") {
        toast.success("Brand Updated Successfully!");
        reset();
        setLoading(false);
        navigate(`/all-brands`);
      }
    } catch (error) {
      console.log("Brand Not update", error);
      toast.error("Failed to update brand. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
            <h3 className="text-[20px] font-semibold">Edit Brand</h3>

            {/* Brand name */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">Brand Name</label>
              <input
                {...register("name")}
                placeholder="Enter brand name"
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Brand Image */}
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[16px] font-semibold">Brand Image</label>
              <input
                {...register("image")}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image.message}</p>
              )}

              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600 mb-1">Current Image:</p>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-md border-2 border-gray-300"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-10 items-center justify-end">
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
                {loading ? "Updating..." : "Update Brand"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditBrand;
