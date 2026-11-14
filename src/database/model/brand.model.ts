import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Mongoose, Types } from 'mongoose';
import { IBrand } from '../../common/interfaces/brand.interface.js';
import { generatSlug } from '../../common/utlis/slug.js';


export type BrandDocument = HydratedDocument<IBrand>

@Schema()
export class Brand {
    constructor( ) { }

    @Prop({ required: true,  type: String,})
    name: string;

    @Prop({ required: true,type: String, })
    slug: string;

    @Prop({ required: false, type: String,})
    image: string;

    @Prop({ type: Types.ObjectId, ref: 'User',})
    createdBy: Types.ObjectId;

    @Prop({type: Types.ObjectId, ref: 'User',})
    updatedBy: Types.ObjectId;

    @Prop({type: Date, default: null, })
    deletedAt: Date;

    @Prop({ type: Date, default: null,})
    restoredAt: Date;

}

export const BrandSchema = SchemaFactory.createForClass(Brand);

export const BrandModel = MongooseModule.forFeatureAsync([
    {
        name: Brand.name,
        useFactory: () => {
            BrandSchema.pre('validate', function (this: HydratedDocument<Brand>) {
                console.log('Brand validate middleware started');
                console.log('Brand name:', this.name);

                if (this.isModified('name')) {
                    this.slug = generatSlug(this.name);
                    console.log('Generated slug:', this.slug);
                }
            });

            return BrandSchema;
        },
    },
]);