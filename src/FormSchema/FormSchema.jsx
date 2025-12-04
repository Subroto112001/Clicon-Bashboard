import z from "zod";

export const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"), // lowercase
  targetUrl: z.string().url("Invalid URL format"), // camelCase
  targetType: z.string().min(1, "Target Type is required"),
  priority: z.coerce.number().min(1, "Priority should be 1 or higher"), // lowercase
  startDate: z.string().min(1, "Start Date is required"), // camelCase
  endDate: z.string().min(1, "End Date is required"),
  image: z.any().refine((file) => file?.length === 1, "Image is required"),
});

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),

  category: z.string().min(1, "Category is required"),
  subCategory: z.string().optional().nullable(),
  brand: z.string().optional(),

  sku: z.string().optional(),
  wholeSalePrice: z.number().nonnegative(),
  retailPrice: z.number().nonnegative(),
  stock: z.number().nonnegative(),

  size: z.array(z.string()).optional(),
  color: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),

  rating: z.number().min(0).max(5).optional(),

  warrantyInformation: z.string().optional(),
  shippingInformation: z.string().optional(),
  manufactureCountry: z.string().optional(),

  groupUnit: z.string().optional(),
  groupUnitQuantity: z.number().min(1).default(1),

  unit: z.enum(["Piece", "Kg", "Gram", "Packet", "Custom"]),

  warehouseLocation: z.string().optional(),

  alertQuantity: z.number().min(4, "Alert quantity must be at least 4"),

  returnPolicy: z.string().optional(),
  minimumOrderQuantity: z.number().min(5, "MOQ must be at least 5"),
  image: z.any().optional(),
});

export const variantSchema = z.object({
  product: z.string().min(1, "Product is required"),

  variantName: z.string().min(1, "Variant name is required"),

  size: z.string().optional(),
  color: z.string().optional(),

  stockVariant: z
    .number({
      required_error: "Stock quantity is required",
      invalid_type_error: "Stock quantity must be a number",
    })
    .nonnegative("Stock cannot be negative"),

  alertVariantStock: z
    .number({
      required_error: "Alert stock is required",
      invalid_type_error: "Alert stock must be a number",
    })
    .min(1, "Alert stock must be at least 1"),

  retailPrice: z
    .number({
      required_error: "Retail price is required",
      invalid_type_error: "Retail price must be a number",
    })
    .nonnegative("Retail price cannot be negative"),

  wholeSalePrice: z
    .number({
      required_error: "Wholesale price is required",
      invalid_type_error: "Wholesale price must be a number",
    })
    .nonnegative("Wholesale price cannot be negative"),

  image: z.any().optional(),
});

export const multipleProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),

  category: z.string().min(1, "Category is required"),
  subCategory: z.string().optional().nullable(),
  brand: z.string().optional(),
  sku: z.string().optional(),
  wholeSalePrice: z
    .number({
      required_error: "Wholesale price is required",
      invalid_type_error: "Must be a number",
    })
    .nonnegative(),
  retailPrice: z
    .number({
      required_error: "Retail price is required",
      invalid_type_error: "Must be a number",
    })
    .nonnegative(),
  rating: z.number().min(0).max(5).optional(),
  warrantyInformation: z.string().optional(),
  shippingInformation: z.string().optional(),
  manufactureCountry: z.string().optional(),
  groupUnit: z.string().optional(),
  groupUnitQuantity: z
    .number({
      invalid_type_error: "Must be a number",
    })
    .min(1),

  unit: z.enum(["Piece", "Kg", "Gram", "Packet", "Custom"]),
  warehouseLocation: z.string().optional(),
  returnPolicy: z.string().optional(),
  minimumOrderQuantity: z
    .number({
      invalid_type_error: "Must be a number",
    })
    .min(5, "MOQ must be at least 5"),
  tags: z.array(z.string()).optional(),
  variantType: z.enum(["MultipleVariant"]),
});
