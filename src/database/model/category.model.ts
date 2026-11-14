

import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { ICategory } from '../../common/interfaces/category.interface.js';
import { generatSlug } from '../../common/utlis/slug.js';

export type CategoryDocument = HydratedDocument<ICategory>;

@Schema()
export class Category {
    constructor() { }

    @Prop({ required: true, type: String })
    name: string;

    @Prop({ required: true, type: String })
    slug: string;

    @Prop({ required: false, type: String })
    image: string;

    @Prop({ type: Types.ObjectId, ref: 'User' })
    createdBy: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: 'User' })
    updatedBy: Types.ObjectId;

    @Prop({ type: Date, default: null })
    deletedAt: Date;

    @Prop({ type: Date, default: null })
    restoredAt: Date;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

export const CategoryModel = MongooseModule.forFeatureAsync([
    {
        name: Category.name,
        useFactory: () => {
            CategorySchema.pre('validate', function (this: HydratedDocument<Category>) {
                console.log('Category validate middleware started');
                console.log('Category name:', this.name);

                if (this.isModified('name')) {
                    this.slug = generatSlug(this.name);
                    console.log('Generated slug:', this.slug);
                }
            });

            return CategorySchema;
        },
    },
]);
