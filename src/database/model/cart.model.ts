
import { Prop, raw, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { ICartProduct } from '../../common/interfaces/cart.interface.js';

export type CartDocument = HydratedDocument<Cart>;

@Schema({ timestamps: true })
export class Cart {

    @Prop({
        required: true,
        type: Types.ObjectId,
        ref: 'User',
    })
    createdBy: Types.ObjectId;

    @Prop([
        raw({
            productId: {
                type: Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                default: 1,
            },
        }),
    ])
    products: ICartProduct[];

}

export const CartSchema = SchemaFactory.createForClass(Cart);















