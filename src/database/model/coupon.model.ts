
import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { ICoupon } from '../../common/interfaces/coupone.interface.js';

export type CouponDocument = HydratedDocument<Coupon>;

@Schema({ timestamps: true })
export class Coupon implements ICoupon {

    @Prop({  required: true,   type: String,  unique: true, })
    code: string;

    @Prop({  required: true, type: Number,  min: 1,  max: 100,  })
    discount: number;

    @Prop({ required: true, type: Date,   })
    expire: Date;

    @Prop({  required: true,  type: Types.ObjectId,  ref: 'User', })
    createdBy: Types.ObjectId;

    @Prop({  type: Types.ObjectId,  ref: 'User', })
    deletedBy: Types.ObjectId;

    @Prop({  type: Types.ObjectId,  ref: 'User', })
    restoredBy: Types.ObjectId;

    @Prop({  type: Date,  default: null, })
    deletedAt: Date;

    @Prop({   type: Date,    default: null, })
    restoredAt: Date;
}

export const CouponSchema = SchemaFactory.createForClass(Coupon);

export const CouponModel = MongooseModule.forFeature([{
    name:Coupon.name ,  
    schema :CouponSchema
}])