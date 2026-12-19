import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type StockStatus =
  "in_stock" | "low_stock" | "out_of_stock" | "preorder";
export type ProductTag = "new_arrival" | "best_seller" | "featured" | "deal";
export type ProductStatus = "active" | "draft" | "archived";
export type ProductDocument = Product & Document;

@Schema({ timestamps: true, collection: "products" })
export class Product {
  @Prop({ required: true, unique: true, trim: true })
  sku!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug!: string;

  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ required: true })
  brandId!: string;

  @Prop({ required: true })
  brandName!: string;

  @Prop({ required: true })
  brandSlug!: string;

  @Prop({ required: true })
  categoryId!: string;

  @Prop({ required: true })
  categoryName!: string;

  @Prop({ required: true })
  categorySlug!: string;

  /**
   * Multi-category support — a product can belong to multiple categories
   * (e.g. "cargopants" AND "men"). The first element is always the primary
   * category, mirrored to categoryId/categoryName/categorySlug above for
   * backward compatibility with existing queries and indexes.
   */
  @Prop({
    type: [{ categoryId: String, categoryName: String, categorySlug: String }],
    default: [],
  })
  categories!: {
    categoryId: string;
    categoryName: string;
    categorySlug: string;
  }[];

  @Prop({ type: String, default: null })
  subcategoryId!: string | null;

  @Prop({ type: String, default: null })
  subcategoryName!: string | null;

  @Prop({ type: String, default: null })
  subcategorySlug!: string | null;

  @Prop({ required: true, min: 0 })
  price!: number;

  @Prop({ type: Number, default: null })
  compareAtPrice!: number | null;

  @Prop({ default: 0, min: 0 })
  stock!: number;

  @Prop({ default: 0, min: 0 })
  reserved!: number;

  @Prop({ type: [String], default: [] })
  images!: string[];

  @Prop({ default: "" })
  description!: string;

  @Prop({ default: "" })
  descriptionHtml!: string;

  @Prop({ type: [{ label: String, value: String }], default: [] })
  specs!: { label: string; value: string }[];

  @Prop({
    type: String,
    enum: ["active", "draft", "archived"],
    default: "draft",
  })
  status!: ProductStatus;

  @Prop({
    type: [String],
    enum: ["new_arrival", "best_seller", "featured", "deal"],
    default: [],
  })
  tags!: ProductTag[];

  /**
   * Size variants offered for this product (e.g. ["XS","S","M","L"]).
   * Empty array = one-size product (no size selector shown at checkout).
   * Stock is still tracked at the product level; per-size stock is future work.
   */
  @Prop({ type: [String], default: [] })
  sizes!: string[];

  @Prop({ default: 0 })
  ratingAvg!: number;

  @Prop({ default: 0 })
  ratingCount!: number;

  @Prop({ type: String, default: null })
  lastModifiedBy!: string | null;

  // ── Shipping weight / dimensions ──────────────────────────────────────────

  /**
   * Packed weight in grams. Used by ShippingResolverService to compute
   * chargeable weight = max(actual, volumetric).
   * A product should not be publishable without this field set.
   */
  @Prop({ type: Number, default: null })
  packageWeightGrams!: number | null;

  /**
   * Outer dimensions of the packed parcel in centimetres.
   * Volumetric weight formula: (l × w × h) / 5000 × 1000 grams.
   */
  @Prop({
    type: { l: Number, w: Number, h: Number },
    default: null,
    _id: false,
  })
  packageDims!: { l: number; w: number; h: number } | null;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
// sku and slug: unique indexes already created by unique: true in @Prop
// Compound and non-unique indexes that @Prop can't express:
ProductSchema.index({ categorySlug: 1, status: 1 });
ProductSchema.index({ "categories.categorySlug": 1, status: 1 });
ProductSchema.index({ subcategorySlug: 1, status: 1 });
ProductSchema.index({ brandSlug: 1, status: 1 });
ProductSchema.index({ tags: 1, status: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ status: 1 });
