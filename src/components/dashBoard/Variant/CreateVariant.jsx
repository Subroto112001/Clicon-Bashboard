import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { variantSchema } from "@/FormSchema/FormSchema";
import { useCategoryData, useSingleSubCategoryData, useVariantCreate } from "@/hooks/api-mutation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";


const CreateVariant = () => {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [subCategory, setSubCategory] = useState("");
  const [product, setProduct] = useState(null);
  const createVariantMutation = useVariantCreate();
  const navigate = useNavigate();
  const { data: categoryData, isPending, isError } = useCategoryData();
  const { data: subcategoryData } = useSingleSubCategoryData(subCategory);

   useEffect(() => {
     setProduct(subcategoryData?.data?.product || null);
   }, [subcategoryData]);

  const form = useForm({
    resolver: zodResolver(variantSchema),
    defaultValues: {
      product: "",
      variantName: "",
      size: "",
      color: "",
      stockVariant: 0,
      alertVariantStock: 0,
      retailPrice: 0,
      wholeSalePrice: 0,
      image: null,
    },
  });

  if (isPending) return <h1>Loading ..</h1>;
  if (isError) return <h1>Error loading!</h1>;

  const targetCategory = categoryData?.data?.find(
    (c) => c._id === form.watch("category")
  );

 
  async function onSubmit(values) {
    try {
      setLoading(true);
      const response = await createVariantMutation.mutateAsync(values);
      if (response.status === "OK") {
        toast.success(response.message);
        navigate("/all-variants");
        form.reset();
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create variant. Please try again.");
    } finally {
      setPreview(null);
      form.reset();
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
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4"
        >
          {/* Category */}
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <select {...field} className="w-full border p-2 rounded">
                    <option value="">Select Category</option>
                    {categoryData?.data?.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Subcategory */}
          <FormField
            control={form.control}
            name="subcategory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subcategory</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    className="w-full border p-2 rounded"
                    disabled={!targetCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                  >
                    <option value="">Select Subcategory</option>
                    {targetCategory?.subCategoryholder?.map((sub) => (
                      <option key={sub._id} value={sub.slug}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Product */}
          <FormField
            control={form.control}
            name="product"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    className="w-full border p-2 rounded"
                    disabled={!subcategoryData}
                    onChange={(e) => {
                      field.onChange(e.target.value); // proper react-hook-form binding
                    }}
                  >
                    <option value="">Select Product</option>
                    {product?.map((pro) => (
                      <option key={pro._id} value={pro._id}>
                        {pro.name}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Variant Name */}
          <FormField
            control={form.control}
            name="variantName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Variant Name</FormLabel>
                <FormControl>
                  <Input placeholder="Size M / Blue Edition" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Size */}
          <FormField
            control={form.control}
            name="size"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Size</FormLabel>
                <FormControl>
                  <Input placeholder="M / L / XL" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Color */}
          <FormField
            control={form.control}
            name="color"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Color</FormLabel>
                <FormControl>
                  <Input placeholder="Red / Black / Blue" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Stock Variant */}
          <FormField
            control={form.control}
            name="stockVariant"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock Variant</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="50"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Alert Variant Stock */}
          <FormField
            control={form.control}
            name="alertVariantStock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock Alert</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="5"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Retail Price */}
          <FormField
            control={form.control}
            name="retailPrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Retail Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="1200"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Wholesale Price */}
          <FormField
            control={form.control}
            name="wholeSalePrice"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Wholesale Price</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="1000"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Image */}
          <FormField
            control={form.control}
            name="image"
            render={({ field: { onChange, value, ...field } }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Image</FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    {...field}
                    onChange={(e) => {
                      handlePreview(e);
                      onChange(e.target.files);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Preview */}
          {preview && (
            <div className="md:col-span-2">
              <img
                src={preview}
                alt="Preview"
                className="w-40 h-40 object-cover border rounded-md"
              />
            </div>
          )}

          {/* Submit Button */}
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </Form>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
    </div>
  );
};

export default CreateVariant;
