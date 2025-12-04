import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { formSchema } from "@/FormSchema/FormSchema";
import { useBannerCreate } from "@/hooks/api-mutation";
import { useNavigate } from "react-router-dom";

const LetsCreateBanner = () => {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const createBannerMutation = useBannerCreate();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  // handle onSubmit
  async function onSubmit(values) {
    try {
      setLoading(true);
      const response = await createBannerMutation.mutateAsync(values);
      if (response.status === "OK") {
        toast.success(response.message);
        navigate("/all-banners");
        reset();
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create banner. Please try again.");
    } finally {
      setPreview(null);
      reset();
      setLoading(false);
    }
  }

  const handlePreview = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="p-4">
          <div className="flex flex-col gap-6">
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
                {errors.image && (
                  <p className="text-red-500 text-sm">{errors.image.message}</p>
                )}
              </div>
            </div>

            {/* Preview */}
            {preview && (
              <img
                src={preview}
                className="w-40 h-40 object-cover border rounded-md mt-3"
              />
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={createBannerMutation.isPending}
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

export default LetsCreateBanner;
