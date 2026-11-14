import { Module } from '@nestjs/common';

import { BrandModel } from '../../database/model/brand.model.js';
import { BrandController } from './brand.controller.js';
import { BrandService } from './brand.service.js';

@Module({
    imports: [
        BrandModel,
    ],

    controllers: [BrandController],

    providers: [BrandService],

    exports: [BrandService],
})
export class BrandModule {}