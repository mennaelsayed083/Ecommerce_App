

import { Types } from 'mongoose';

export interface IProduct {
    name: string;
    description: string;
    slug: string;
    image: string;
    gallary: string[];
    productId: string;
    stock: number;
    rating: number;
    originalPrice: number;
    salePrice: number;
    discountPercentage: number;
    finalPrice: number;
    categoryId: Types.ObjectId;
    brandId: Types.ObjectId;
    createdBy: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt?: Date;
    deletedAt: Date | null;
    restoredAt: Date | null;
}
