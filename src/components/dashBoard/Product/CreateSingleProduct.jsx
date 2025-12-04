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
  useBrandData,
  useCategoryData,
  useSingleProductCreate,
} from "@/hooks/api-mutation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { productSchema } from "@/FormSchema/FormSchema";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CreateSingleProduct = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const form = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "",
      subCategory: "",
      brand: "",
      sku: "",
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
      image: [],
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

  const createSingleProduct = useSingleProductCreate();
  const { data: categoryData, isPending, isError } = useCategoryData();
  const { data: brandData } = useBrandData();

  if (isPending) return <h1>Loading ..</h1>;
  if (isError) return <h1>Error loading!</h1>;

  const targetCategory = categoryData?.data?.find(
    (c) => c._id === form.watch("category")
  );

  const onSubmit = async (values) => {
    try {
      setLoading(true);
    const response = await createSingleProduct.mutateAsync(values);
      if (response.status === "OK") {
        setLoading(false);
        navigate(`/all-products`);
        toast.success(response.message);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error("Failed to create Product. Please try again.");
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4"
      >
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

        {/* SubCategory Selector (Dependent on Category) */}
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
                  {/* Format fieldName to Title Case, e.g., 'wholeSalePrice' -> 'WHOLE SALE PRICE' */}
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
                    onChange={(e) => field.onChange(Number(e.target.value))} // Ensure value is stored as number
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
          "returnPolicy",
        ].map((fieldName) => (
          <FormField
            key={fieldName}
            control={form.control}
            name={fieldName}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {/* Format fieldName to Title Case */}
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

        {/* Arrays (Size, Color, Tags) - Using standard inputs with form.register for simpler mapping */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Size Array */}
          <div>
            <label className="font-medium text-sm mb-1 block">Sizes</label>
            {sizeFields.map((item, index) => (
              <Input
                key={item.id}
                {...form.register(`size.${index}`)}
                className="mb-2"
                placeholder="Enter size (e.g., Small, 32)"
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
                placeholder="Enter color (e.g., Red, #FF0000)"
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
                placeholder="Enter tag (e.g., new-arrival, featured)"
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
              <FormLabel>Product Images</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  // Manually handle file change to update field value with FileList as an array
                  onChange={(e) => field.onChange([...(e.target.files || [])])}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end">
          <Button type="submit" disabled={createSingleProduct.isPending}>
            {createSingleProduct.isPending ? "Loading .." : "Create Product"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CreateSingleProduct;
