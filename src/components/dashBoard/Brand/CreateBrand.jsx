import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useCreateBrand } from "@/hooks/api-mutation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const formSchema = z.object({
  name: z.string().min(1, "Brand name is required"),
  image: z
    .any()
    .refine((files) => files?.length > 0, "Brand image is required"),
});

const CreateBrand = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const createBrandMutation = useCreateBrand();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset, 
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null); 
    }
  };

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const response = await createBrandMutation.mutateAsync(values);
      console.log("Create Brand Response:", response);
      if (response.status === "OK") {
        toast.success(response.message || "Brand created successfully!");
        setTimeout(() => {
          reset();
          setImagePreview(null); 
          navigate("/all-brands");
        }, 500); 

      } else {
   
         toast.error(response.message || "Failed to create brand with unknown error.");
      }
      
      setLoading(false);
      
    } catch (error) {
      setLoading(false);
      console.log("Error from Create Brand", error);
    
      toast.error("Failed to create brand. Please try again.");
      
    
      reset();
      setImagePreview(null);
    }
  };

  return (
    <div>
      {/* 💡 FIX 2: Add ToastContainer component */}
      <ToastContainer /> 
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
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
                // The 'register' prop handles the file value, but you need 'onChange' for the preview.
                // You must manually pass the file to handleImageChange while preserving the 'register' logic.
                // A common pattern is to call register's onChange handler inside your custom one.
                onChange={(e) => {
                    handleImageChange(e);
                    register("image").onChange(e); // Ensure react-hook-form updates the value
                }}
                className="w-full p-3 border-2 border-gray-400 rounded-md"
              />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image.message}</p>
              )}

              {/* Image Preview */}
              {imagePreview && (
                <div className="mt-2">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-md border-2 border-gray-300"
                  />
                </div>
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
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateBrand;