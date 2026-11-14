
import { Types } from 'mongoose';

export interface ICart {
    createdBy:Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
    
    products: ICartProduct
}

export interface ICartProduct { 
    productId: Types.ObjectId;
    quantity: number;
}