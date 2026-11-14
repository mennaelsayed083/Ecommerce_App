

import {
    Prop,
    Schema,
    SchemaFactory,
} from '@nestjs/mongoose';

import {
    HydratedDocument,
    Types,
} from 'mongoose';

import { generatSlug } from '../../common/utlis/slug.js';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {

    @Prop({
        required: true,
        type: String,
        trim: true,
    })
    name: string;

    @Prop({
        required: true,
        type: String,
    })
    description: string;

    @Prop({
        type: String,
        unique: true,
    })
    slug: string;

    @Prop({
        required: true,
        type: String,
    })
    image: string;

    @Prop({
        type: [String],
        default: [],
    })
    gallary: string[];

    @Prop({
        required: true,
        type: String,
        unique: true,
    })
    productId: string;

    @Prop({
        required: true,
        type: Number,
        default: 0,
    })
    stock: number;

    @Prop({
        type: Number,
        default: 0,
    })
    rating: number;

    @Prop({
        required: true,
        type: Number,
    })
    originalPrice: number;

    @Prop({
        required: true,
        type: Number,
    })
    salePrice: number;

    @Prop({
        type: Number,
        default: 0,
    })
    discountPercentage: number;

    @Prop({
        required: true,
        type: Number,
    })
    finalPrice: number;

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: 'Category',
    })
    categoryId: Types.ObjectId;

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: 'Brand',
    })
    brandId: Types.ObjectId;

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: 'User',
    })
    createdBy: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: 'User',
    })
    updatedBy?: Types.ObjectId;

    @Prop({
        type: Date,
        default: null,
    })
    deletedAt: Date | null;

    @Prop({
        type: Date,
        default: null,
    })
    restoredAt: Date | null;
}

export const ProductSchema =
    SchemaFactory.createForClass(Product);

ProductSchema.pre('validate', function () {
    if (this.isModified('name')) {
        this.slug = generatSlug(this.name);
    }
});
