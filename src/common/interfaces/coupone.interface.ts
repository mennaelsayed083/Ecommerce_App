
import { Types } from "mongoose";

export interface ICoupon {
    code: string;
    discount: number;
    expire: Date;
    createdBy: Types.ObjectId;
    deletedBy: Types.ObjectId;
    restoredBy: Types.ObjectId;
    deletedAt: Date;
    restoredAt: Date;
}