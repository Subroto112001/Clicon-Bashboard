import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useBannerUpdate, useSingleBannerData } from "@/hooks/api-mutation";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  targetUrl: z.string().url("Invalid URL format"),
  targetType: z.string().min(1, "Target Type is required"),
  priority: z.coerce.number().min(1, "Priority should be 1 or higher"),
  startDate: z.string().min(1, "Start Date is required"),
  endDate: z.string().min(1, "End Date is required"),
  image: z.any().optional(),
});

const EditBanner = () => {
  const { slug } = useParams(); // Get banner slug from URL
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const bannerUpdate = useBannerUpdate(slug);
  // const [fetchingData, setFetchingData] = useState(true);
  const [bannerSlug, setBannerSlug] = useState(null); // Store the actual ID for update
  const { data, isLoading, error } = useSingleBannerData(slug);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });
  console.log(data?.data);
  console.log(data?.data?.slug);

  useEffect(() => {
    if (data?.data) {
      const banner = data.data;
      setBannerSlug(banner.slug); // Store the banner slug for update

      reset({
        title: banner.title,
        description: banner.description,
        targetUrl: banner.targetUrl,
        targetType: banner.targetType,
        priority: banner.priority,
        startDate: banner.startDate,
        endDate: banner.endDate,
      });
      setPreview(banner.image?.url || banner.image);
    }
  }, [data]);

  // Handle update submission
  async function onSubmit(values) {
    try {
      setLoading(true);
      const response = await bannerUpdate.mutateAsync({
        ...values,
        slug: bannerSlug,
      });
   
      toast.success("Banner Updated Successfully!");

      // Navigate back to banner list after 2 seconds
       navigate("/all-banners");
    } catch (error) {
      console.error("Error updating banner:", error);
      toast.error("Failed to update banner. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Image preview when changed
  const handlePreview = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  if (isLoading) {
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

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
            <h3 className="text-[20px] font-semibold">Edit Banner</h3>

            {/* title & description */}
            <div className="flex justify-between gap-5">
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Title</label>
                <input
                  {...register("title")}
                  placeholder="Winter Offer"
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm">{errors.title.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Description</label>
                <input
                  {...register("description")}
                  placeholder="Enter description"
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Target url and type */}
            <div className="flex justify-between gap-5">
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Target URL</label>
                <input
                  {...register("targetUrl")}
                  placeholder="http://yourwebsite.com/"
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.targetUrl && (
                  <p className="text-red-500 text-sm">
                    {errors.targetUrl.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Target Type</label>
                <input
                  {...register("targetType")}
                  placeholder="Category"
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.targetType && (
                  <p className="text-red-500 text-sm">
                    {errors.targetType.message}
                  </p>
                )}
              </div>
            </div>

            {/* Priority & Dates */}
            <div className="flex justify-between gap-5">
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Priority</label>
                <input
                  type="number"
                  {...register("priority")}
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.priority && (
                  <p className="text-red-500 text-sm">
                    {errors.priority.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Start Date</label>
                <input
                  type="date"
                  {...register("startDate")}
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.startDate && (
                  <p className="text-red-500 text-sm">
                    {errors.startDate.message}
                  </p>
                )}
              </div>
            </div>

            {/* End date + Image */}
            <div className="flex justify-between gap-5">
              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">End Date</label>
                <input
                  type="date"
                  {...register("endDate")}
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
                {errors.endDate && (
                  <p className="text-red-500 text-sm">
                    {errors.endDate.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 w-1/2">
                <label className="text-[16px] font-semibold">Image</label>
                <input
                  type="file"
                  {...register("image")}
                  onChange={handlePreview}
                  className="w-full p-3 border-2 border-gray-400 rounded-md"
                />
              </div>
            </div>

            {/* Preview */}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-40 h-40 object-cover border rounded-md mt-3"
              />
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/banner/list")}
                className="text-gray-700 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`text-white bg-blue-600 px-4 py-2 rounded transition flex items-center gap-2 ${
                  loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105"
                }`}
              >
                {loading ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    Updating...
                  </>
                ) : (
                  "Update Banner"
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

export default EditBanner;
