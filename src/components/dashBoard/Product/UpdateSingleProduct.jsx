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

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { productSchema } from "@/FormSchema/FormSchema";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useBrandData, useCategoryData, useProductUpdate, useSingleProductData } from "@/hooks/api-mutation";

const UpdateSingleProduct = () => {
  const { slug } = useParams(); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


 
  const {
    data: productData,
    isLoading: isProductLoading,
    isError: isProductError,
  } = useSingleProductData(slug);

  const { data: categoryData, isLoading: isCategoryLoading } =
    useCategoryData();
  const { data: brandData } = useBrandData();

  const updateProductMutation = useProductUpdate(slug);

  const form = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      subCategory: "",
      brand: "",
      sku: "",
      barCode: "",
      qrCode: "",
      wholeSalePrice: 0,
      retailPrice: 0,
      stock: 0,
      size: [""],
      color: [""],
      tags: [],
      rating: 0,
      shippingInformation: "",
      warrantyInformation: "",
      manufactureCountry: "",
      groupUnit: "",
      groupUnitQuantity: 1,
      unit: "Piece",
      warehouseLocation: "",
      alertQuantity: 4,
      returnPolicy: "",
      minimumOrderQuantity: 5,
      variantType: "SingleVariant",
      image: [], // Usually kept empty unless user uploads NEW images
    },
  });

  // --- Dynamic Field Arrays ---
  const { fields: sizeFields, append: addSize } = useFieldArray({
    control: form.control,
    name: "size",
  });

  const { fields: colorFields, append: addColor } = useFieldArray({
    control: form.control,
    name: "color",
  });

  const { fields: tagFields, append: addTag } = useFieldArray({
    control: form.control,
    name: "tags",
  });

  // 2. Pre-fill form when data arrives
  useEffect(() => {
    if (productData?.data) {
      const product = productData.data;

      // Reset form with existing values
      form.reset({
        name: product.name || "",
        description: product.description || "",
        category: product.category?._id || product.category || "",
        subCategory: product.subCategory?._id || product.subCategory || "",
        brand: product.brand?._id || product.brand || "",
        sku: product.sku || "",
        barCode: product.barCode || "",
        qrCode: product.qrCode || "",
        wholeSalePrice: Number(product.wholeSalePrice) || 0,
        retailPrice: Number(product.retailPrice) || 0,
        stock: Number(product.stock) || 0,
        size: product.size?.length ? product.size : [""],
        color: product.color?.length ? product.color : [""],
        tags: product.tags?.length ? product.tags : [],
        rating: Number(product.rating) || 0,
        shippingInformation: product.shippingInformation || "",
        warrantyInformation: product.warrantyInformation || "",
        manufactureCountry: product.manufactureCountry || "",
        groupUnit: product.groupUnit || "",
        groupUnitQuantity: Number(product.groupUnitQuantity) || 1,
        unit: product.unit || "Piece",
        warehouseLocation: product.warehouseLocation || "",
        alertQuantity: Number(product.alertQuantity) || 4,
        returnPolicy: product.returnPolicy || "",
        minimumOrderQuantity: Number(product.minimumOrderQuantity) || 5,
        variantType: product.variantType || "SingleVariant",
        image: [], // We don't pre-fill file inputs. Backend should handle keeping old images if this is empty.
      });
    }
  }, [productData, form]);

  if (isProductLoading || isCategoryLoading)
    return <div className="p-10">Loading product details...</div>;
  if (isProductError)
    return <div className="p-10 text-red-500">Error loading product data.</div>;

  const targetCategory = categoryData?.data?.find(
    (c) => c._id === form.watch("category")
  );

 const onSubmit = async (values) => {
   try {
     setLoading(true);

     // Pass values directly to the mutation
     const response = await updateProductMutation.mutateAsync(values);

     if (response.status === "OK") {
       setLoading(false);
       navigate(`/all-products`);
       toast.success(response.message || "Product updated successfully");
     }
   } catch (error) {
     setLoading(false);
     console.error(error);

     // Better error message handling
     const errorMessage =
       error.response?.data?.message ||
       error.message ||
       "Failed to update Product. Please try again.";

     toast.error(errorMessage);
   }
 };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4"
      >
        <div className="md:col-span-2 mb-4">
          <h2 className="text-xl font-bold">
            Update Product: {productData?.data?.name}
          </h2>
        </div>

        {/* Product Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. iPhone 15 Pro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* SKU */}
        <FormField
          control={form.control}
          name="sku"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SKU</FormLabel>
              <FormControl>
                <Input placeholder="ABC-123" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Category Selector */}
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <select {...field} className="w-full border p-2 rounded">
                  <option value="">Select Category</option>
                  {categoryData.data?.map((category) => (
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

        {/* SubCategory Selector */}
        <FormField
          control={form.control}
          name="subCategory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sub Category</FormLabel>
              <FormControl>
                <select
                  {...field}
                  className="w-full border p-2 rounded"
                  disabled={!targetCategory}
                >
                  <option value="">Select Sub Category</option>
                  {targetCategory?.subCategoryholder?.map((sub) => (
                    <option key={sub._id} value={sub._id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Brand Selector */}
        <FormField
          control={form.control}
          name="brand"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Brand</FormLabel>
              <FormControl>
                <select {...field} className="w-full border p-2 rounded">
                  <option value="">Select Brand</option>
                  {brandData?.data?.map((brand) => (
                    <option key={brand._id} value={brand._id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write product description..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Numeric fields */}
        {[
          "wholeSalePrice",
          "retailPrice",
          "stock",
          "groupUnitQuantity",
          "alertQuantity",
          "rating",
          "minimumOrderQuantity",
        ].map((fieldName) => (
          <FormField
            key={fieldName}
            control={form.control}
            name={fieldName}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {fieldName
                    .replace(/([A-Z])/g, " $1")
                    .toUpperCase()
                    .trim()}
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="any"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {/* Unit selector */}
        <FormField
          control={form.control}
          name="unit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Unit</FormLabel>
              <FormControl>
                <select {...field} className="w-full p-2 border rounded">
                  <option value="Piece">Piece</option>
                  <option value="Kg">Kg</option>
                  <option value="Gram">Gram</option>
                  <option value="Packet">Packet</option>
                  <option value="Custom">Custom</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Text fields */}
        {[
          "warrantyInformation",
          "manufactureCountry",
          "shippingInformation",
          "groupUnit",
          "warehouseLocation",
          "barCode",
          "qrCode",
          "returnPolicy",
        ].map((fieldName) => (
          <FormField
            key={fieldName}
            control={form.control}
            name={fieldName}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {fieldName.replace(/([A-Z])/g, " $1").toUpperCase()}
                </FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {/* Variant Type */}
        <FormField
          control={form.control}
          name="variantType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Variant Type</FormLabel>
              <FormControl>
                <select {...field} className="border p-2 rounded w-full">
                  <option value="SingleVariant">Single Variant</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Arrays (Size, Color, Tags) */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Size Array */}
          <div>
            <label className="font-medium text-sm mb-1 block">Sizes</label>
            {sizeFields.map((item, index) => (
              <Input
                key={item.id}
                {...form.register(`size.${index}`)}
                className="mb-2"
                placeholder="Enter size"
              />
            ))}
            <Button variant="outline" type="button" onClick={() => addSize("")}>
              + Add Size
            </Button>
          </div>

          {/* Color Array */}
          <div>
            <label className="font-medium text-sm mb-1 block">Colors</label>
            {colorFields.map((item, index) => (
              <Input
                key={item.id}
                {...form.register(`color.${index}`)}
                className="mb-2"
                placeholder="Enter color"
              />
            ))}
            <Button
              variant="outline"
              type="button"
              onClick={() => addColor("")}
            >
              + Add Color
            </Button>
          </div>

          {/* Tags Array */}
          <div>
            <label className="font-medium text-sm mb-1 block">Tags</label>
            {tagFields.map((item, index) => (
              <Input
                key={item.id}
                {...form.register(`tags.${index}`)}
                className="mb-2"
                placeholder="Enter tag"
              />
            ))}
            <Button variant="outline" type="button" onClick={() => addTag("")}>
              + Add Tag
            </Button>
          </div>
        </div>

        {/* Image upload */}
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Update Product Images</FormLabel>
              {/* Optional: Display existing images here if URL is available in productData */}
              {productData?.data?.image && (
                <div className="flex gap-2 mb-2">
                  {/* Assuming image is an object or array of objects with url */}
                  {Array.isArray(productData.data.image) ? (
                    productData.data.image.map((img, i) => (
                      <img
                        key={i}
                        src={img.url || img}
                        alt="Existing"
                        className="w-16 h-16 object-cover rounded border"
                      />
                    ))
                  ) : (
                    <img
                      src={productData.data.image.url || productData.data.image}
                      alt="Existing"
                      className="w-16 h-16 object-cover rounded border"
                    />
                  )}
                </div>
              )}
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => field.onChange([...(e.target.files || [])])}
                />
              </FormControl>
              <div className="text-xs text-muted-foreground mt-1">
                Upload new images only if you wish to replace/append (depending
                on backend logic).
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end">
          <Button
            type="submit"
            disabled={updateProductMutation.isPending || loading}
          >
            {updateProductMutation.isPending || loading
              ? "Updating..."
              : "Update Product"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default UpdateSingleProduct;
