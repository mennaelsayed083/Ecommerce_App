
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ProductController } from './product.controller.js';
import { ProductService } from './product.service.js';

import {
    Product,
    ProductSchema,
} from '../../database/model/product.model.js';

import {
    Brand,
    BrandSchema,
} from '../../database/model/brand.model.js';

import {
    Category,
    CategorySchema,
} from '../../database/model/category.model.js';

import { S3Module } from '../../common/services/s3/s3.module.js';
import { ProductResolver } from './product.resolve.js';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Product.name, schema: ProductSchema },
            { name: Brand.name, schema: BrandSchema },
            { name: Category.name, schema: CategorySchema },
        ]),
        S3Module,
    ],

    controllers: [ProductController],
    providers: [ProductService ,ProductResolver],
    exports: [ProductService],
})
export class ProductModule {}

