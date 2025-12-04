import { api } from "@/lib/axios";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// Mutations

// create banner
export const useBannerCreate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();
      for (const key in values) {
        if (key === "image") {
          formData.append("image", values.image[0]);
        } else {
          formData.append(key, values[key]);
        }
      }
      const response = await api.post("/banner/create-banner", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Banner Created Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["banners"] });
    },
    onError: (error) => {
      console.error("Error creating banner:", error);
    },
  });
};

// get all banners data
export const useBannerData = () => {
  // Access the client
  const queryClient = useQueryClient();

  // Queries
  return useQuery({
    queryKey: ["getAllBanners"],
    queryFn: async () => {
      const response = await api.get("/banner/get-all-banner");
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Banner query settled.");
    },
  });
};

// single banner data fetch
export const useSingleBannerData = (slug) => {
  return useQuery({
    queryKey: ["getSingleBanner", slug],
    queryFn: async () => {
      const response = await api.get(`/banner/get-single-banner/${slug}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Banner query settled.");
    },
  });
};

// update banner
export const useBannerUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      for (const key in values) {
        if (key === "image") {
          if (values.image && values.image.length > 0) {
            formData.append("image", values.image[0]); // new image
          }
        } else {
          formData.append(key, values[key]);
        }
      }

      const response = await api.put(`banner/update-banner/${slug}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Banner Updated Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["banners"] });
    },
    onError: (error) => {
      console.error("Error updating banner:", error);
    },
  });
};
// delete banner

export const useBannerDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(`/banner/delete-banner/${slug}`);
      return response.data;
    },

    onSuccess: () => {
      // Invalidate the query and trigger a refetch of the banner list
      queryClient.invalidateQueries({ queryKey: ["getAllBanners"] });
      console.log("Banner deleted successfully. Refetching banners...");
    },

    // On error: Handle any errors gracefully
    onError: (error) => {
      console.error("Error deleting banner:", error);
      // You can show a user-friendly message here or even retry the operation
    },

    // Optional: Use onSettled if you need to log or perform any other task after the mutation is done
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};

// ************ category mutations ************
// create category
export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();
      for (const key in values) {
        if (key === "image") {
          formData.append("image", values.image[0]);
        } else {
          formData.append(key, values[key]);
        }
      }
      const response = await api.post("/category/create-category", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Category Created Successfully", data);
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      console.error("Error creating Category:", error);
    },
  });
};

// get all categories data
export const useCategoryData = () => {
  // Queries
  return useQuery({
    queryKey: ["getAllCategories"],
    queryFn: async () => {
      const response = await api.get("/category/get-allCategory");
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Category query settled.");
    },
  });
};

// single category data fetch
export const useSingleCategoryData = (slug) => {
  return useQuery({
    queryKey: ["getSingleCategory", slug],
    queryFn: async () => {
      const response = await api.get(`/category/get-single-Category/${slug}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Banner query settled.");
    },
  });
};

// update category
export const useCategoryUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      for (const key in values) {
        if (key === "image") {
          if (values.image && values.image.length > 0) {
            formData.append("image", values.image[0]); // new image
          }
        } else {
          formData.append(key, values[key]);
        }
      }

      const response = await api.put(
        `category/update-single-Category/${slug}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Category Updated Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      console.error("Error updating category:", error);
    },
  });
};

// delete category
export const useCategoryDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(
        `/category/delete_single-category/${slug}`
      );
      return response.data;
    },

    onSuccess: () => {
      // Invalidate the query and trigger a refetch of the category list
      queryClient.invalidateQueries({ queryKey: ["getAllCategories"] });
      console.log("Category deleted successfully. Refetching categories...");
    },

    // On error: Handle any errors gracefully
    onError: (error) => {
      console.error("Error deleting category:", error);
      // You can show a user-friendly message here or even retry the operation
    },

    // Optional: Use onSettled if you need to log or perform any other task after the mutation is done
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};

// barand create
export const useCreateBrand = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();
      for (const key in values) {
        if (key === "image") {
          formData.append("image", values.image[0]);
        } else {
          formData.append(key, values[key]);
        }
      }
      const response = await api.post("/brand/createBrand", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
    onSuccess: (data) => {
      console.log("Brand Created Successfully", data);
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
    onError: (error) => {
      console.error("Error creating Brand:", error);
    },
  });
};
// all brands
export const useBrandData = () => {
  // Queries
  return useQuery({
    queryKey: ["getAllBrands"],
    queryFn: async () => {
      const response = await api.get("/brand/allBrand");
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Brand query settled.");
    },
  });
};
// single brand data fetch
export const useSingleBrandData = (slug) => {
  return useQuery({
    queryKey: ["getSingleBrand", slug],
    queryFn: async () => {
      const response = await api.get(`/brand/singleBrand/${slug}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Brand query settled.");
    },
  });
};
// update brand
export const useBrandUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      for (const key in values) {
        if (key === "image") {
          if (values.image && values.image.length > 0) {
            formData.append("image", values.image[0]); // new image
          }
        } else {
          formData.append(key, values[key]);
        }
      }

      const response = await api.put(`brand/updateBrand/${slug}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Brand Updated Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
    onError: (error) => {
      console.error("Error updating brand:", error);
    },
  });
};

// delete brand
export const useBrandDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(`/brand/deleteBrand/${slug}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllBrands"] });
      console.log("Brand deleted successfully. Refetching brands...");
    },
    onError: (error) => {
      console.error("Error deleting brand:", error);
    },
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};

// create sub-category
export const useCreateSubCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const response = await api.post(
        "/subcategory/create-subcategory",
        {
          name: values.name,
          category: values.category,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      console.log("Sub-Category Created Successfully", data);
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["subCategories"] });
    },
    onError: (error) => {
      console.error("Error creating Sub-Category:", error);
    },
  });
};
// all sub-categories
export const useAllSubCategories = () => {
  // Access the client
  const queryClient = useQueryClient();

  // Queries
  return useQuery({
    queryKey: ["getAllSubCategories"],
    queryFn: async () => {
      const response = await api.get("/subcategory/getall-subcategory");
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Sub-Category query settled.");
    },
  });
};

// delete sub-category
export const useSubCategoryDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(
        `/subcategory/deleteSingle-subcategory/${slug}`
      );
      return response.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllSubCategories"] });
      console.log(
        "Sub-Category deleted successfully. Refetching sub-categories..."
      );
    },

    onError: (error) => {
      console.error("Error deleting sub-category:", error);
    },
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};
// edit sub-category
export const useSubCategoryUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      // Directly send JSON data - no need for FormData
      const response = await api.put(
        `subcategory/updateSingle-subcategory/${slug}`,
        {
          name: values.name,
          category: values.category,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Sub-Category Updated Successfully", data);

      // Invalidate both single and list queries
      queryClient.invalidateQueries({ queryKey: ["subCategories"] });
      queryClient.invalidateQueries({ queryKey: ["subcategory", slug] });

      // Optional: Show success toast
      // toast.success("Subcategory updated successfully");
    },
    onError: (error) => {
      console.error("Error updating Sub-category:", error);
      // Optional: Show error toast
      // toast.error(error?.response?.data?.message || "Failed to update subcategory");
    },
  });
};
// single sub-category data fetch
export const useSingleSubCategoryData = (slug) => {
  return useQuery({
    queryKey: ["getSingleSubCategory", slug],
    queryFn: async () => {
      const response = await api.get(
        `/subcategory/getSingle-subcategory/${slug}`
      );

      return response.data;
    },
    enabled: !!slug,
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("SubCategory query settled.");
    },
  });
};

// create a product
export const useSingleProductCreate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      for (const key in values) {
        if (key === "image") {
          // Append each image file individually
          values.image.forEach((file) => {
            formData.append("image", file);
          });
        } else if (Array.isArray(values[key])) {
          // Append array items individually with the same key
          // This way backend receives them as an array
          values[key].forEach((item) => {
            formData.append(`${key}[]`, item);
          });
        } else {
          formData.append(key, values[key]);
        }
      }

      const response = await api.post("/product/create-product", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
    onSuccess: (data) => {
      console.log("Product Created Successfully", data);
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      console.error("Error creating product:", error);
    },
  });
};

// get all products data
export const useProductsData = (type = "single") => {
  return useQuery({
    queryKey: ["getAllProducts", type],
    queryFn: async () => {
      const response = await api.get(`/product/getall-Product?type=${type}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Product query settled.");
    },
  });
};
// delete product

export const useProductDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(`/product/delete-Product/${slug}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllProducts"] });
      console.log("Product deleted successfully. Refetching products...");
    },
    onError: (error) => {
      console.error("Error deleting product:", error);
    },
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};

// update product
export const useProductUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();

      // Iterate through all values
      for (const key in values) {
        if (key === "image") {
          // Handle image files
          if (values.image && values.image.length > 0) {
            values.image.forEach((file) => formData.append("image", file));
          }
        } else if (Array.isArray(values[key])) {
          // Handle arrays (size, color, tags)
          values[key].forEach((item) => {
            formData.append(`${key}[]`, item);
          });
        } else if (values[key] !== undefined && values[key] !== null) {
          // Handle all other values
          formData.append(key, values[key]);
        }
      }

      const response = await api.put(
        `product/UpdateSingle-Product/${slug}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Product Updated Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", slug] });
    },
    onError: (error) => {
      console.error("Error updating products:", error);
    },
  });
};

// single product data fetch
export const useSingleProductData = (slug) => {
  return useQuery({
    queryKey: ["getSingleProduct", slug],
    queryFn: async () => {
      const response = await api.get(`/product/getSingle-Product/${slug}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Product query settled.");
    },
  });
};

// create variant
export const useVariantCreate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const formData = new FormData();
      for (const key in values) {
        if (key === "image") {
          formData.append("image", values.image[0]);
        } else {
          formData.append(key, values[key]);
        }
      }
      const response = await api.post("/variant/create-variant", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Variant Created Successfully", data);
      queryClient.invalidateQueries({ queryKey: ["variants"] });
    },
    onError: (error) => {
      console.error("Error creating variant:", error);
    },
  });
};
// all variant
export const useAllVariantProductData = () => {
  // Access the client
  const queryClient = useQueryClient();

  // Queries
  return useQuery({
    queryKey: ["getAllVariants"],
    queryFn: async () => {
      const response = await api.get("/variant/getAllvariant");
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Variant query settled.");
    },
  });
};

// delete variant
export const useVariantDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug) => {
      const response = await api.delete(`/variant/delete-variant/${slug}`);
      return response.data;
    },

    onSuccess: () => {
      // Invalidate the query and trigger a refetch of the variant list
      queryClient.invalidateQueries({ queryKey: ["getAllVariants"] });
      console.log("Variant deleted successfully. Refetching variants...");
    },

    // On error: Handle any errors gracefully
    onError: (error) => {
      console.error("Error deleting variant:", error);
    },
    onSettled: () => {
      console.log("Delete operation completed.");
    },
  });
};
// update variant
export const useVariantUpdate = (slug) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (values) => {
      const response = await api.put(
        `variant/update-variant-info/${slug}`,
        values
      );

      return response.data;
    },
    onSuccess: (data) => {
      console.log("Variant Updated Successfully", data);

      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["variants"] });
    },
    onError: (error) => {
      console.error("Error updating variant:", error);
    },
  });
};

// single variant data fetch
export const useSingleVariantData = (slug) => {
  return useQuery({
    queryKey: ["getSingleVariant", slug],
    queryFn: async () => {
      const response = await api.get(`/variant/getSingleVaraint/${slug}`);
      return response.data;
    },
    onError: (error) => {
      console.error("Query Error: ", error.message);
    },
    onSettled: () => {
      // Log when the query has completed (successfully or with error)
      console.log("Variant query settled.");
    },
  });
};
