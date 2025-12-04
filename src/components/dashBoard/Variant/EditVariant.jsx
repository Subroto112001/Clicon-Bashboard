import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

import { variantSchema } from "@/FormSchema/FormSchema";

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
import {
  useCategoryData,
  useSingleSubCategoryData,
  useSingleVariantData,
  useVariantUpdate,
} from "@/hooks/api-mutation";

const EditVariant = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [subCategory, setSubCategory] = useState("");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const { data: variantData, isPending: loadingVariant } =
    useSingleVariantData(slug);
  const { data: categoryData } = useCategoryData();
  console.log(variantData);
  const updateVariantMutation = useVariantUpdate(slug);

  const { data: subcategoryData } = useSingleSubCategoryData(subCategory);

  const form = useForm({
    resolver: zodResolver(variantSchema),
    defaultValues: {
      category: "",
      subcategory: "",
      product: "",
      variantName: "",
      size: "",
      color: "",
      stockVariant: 0,
      alertVariantStock: 0,
      retailPrice: 0,
      wholeSalePrice: 0,
    },
  });

  // Load initial variant data into form
  useEffect(() => {
    if (variantData?.data) {
      const v = variantData.data;

      form.reset({
        category: v.category?._id || "",
        subcategory: v.subcategory?.slug || "",
        product: v.product?._id || "",
        variantName: v.variantName || "",
        size: v.size || "",
        color: v.color || "",
        stockVariant: v.stockVariant || 0,
        alertVariantStock: v.alertVariantStock || 0,
        retailPrice: v.retailPrice || 0,
        wholeSalePrice: v.wholeSalePrice || 0,
      });

      setSubCategory(v.subcategory?.slug || "");
    }
  }, [variantData]);

  // Load product list when subcategory changes
  useEffect(() => {
    setProduct(subcategoryData?.data?.product || []);
  }, [subcategoryData]);

  if (loadingVariant) return <h1>Loading...</h1>;

  const targetCategory = categoryData?.data?.find(
    (c) => c._id === form.watch("category")
  );


  async function onSubmit(values) {
    try {
      setLoading(true);
      const response = await updateVariantMutation.mutateAsync(values);

      if (response.status === "OK") {
        toast.success("Variant updated successfully!");
        navigate("/all-variants");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update variant");
    } finally {
      setLoading(false);
    }
  }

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
                    onChange={(e) => {
                      field.onChange(e.target.value);
                      setSubCategory(e.target.value);
                    }}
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
                    disabled={!product}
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
                  <Input {...field} placeholder="Blue Edition / Size M" />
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
                  <Input {...field} placeholder="M / XL / Free Size" />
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
                  <Input {...field} placeholder="Red / Blue / Black" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Stock */}
          <FormField
            control={form.control}
            name="stockVariant"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Stock Alert */}
          <FormField
            control={form.control}
            name="alertVariantStock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Alert Stock</FormLabel>
                <FormControl>
                  <Input
                    type="number"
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
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Variant"}
            </Button>
          </div>
        </form>
      </Form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default EditVariant;
