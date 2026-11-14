

import { Types } from 'mongoose';

export interface ICategory {
    name: string;
    slug: string;
    image?: string;
    createdBy: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    deletedAt: Date | null;
    restoredAt: Date | null;
}
