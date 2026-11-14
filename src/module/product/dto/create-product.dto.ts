

import {
    IsString,
    MinLength,
    IsNumber,
    IsPositive,
    IsOptional,
    MaxLength,
    IsMongoId,
} from 'class-validator';

import { Type } from 'class-transformer';
import { Types } from 'mongoose';
import { IsGte } from '../../../common/decorator/gte.decorator.js';

export class CreateProductDto {

    @IsString()
    @MinLength(3)
    @MaxLength(100)
    name!: string;

    @IsString()
    @MinLength(6)
    @MaxLength(100)
    description!: string;

    @Type(() => Number)
    @IsNumber()
    @IsPositive()
    @IsOptional()
    originalPrice!: number;

    @Type(() => Number)
    @IsNumber()
    @IsPositive()
    @IsOptional()
    @IsGte(['originalPrice'])
    salePrice!: number;

    @Type(() => Number)
    @IsNumber()
    @IsPositive()
    @IsOptional()
    stock!: number;

    @IsString()
    @IsOptional()
    productId?:string

    @IsString()
    @IsOptional()
    brandId!:string

    @IsOptional()
    @MinLength(0)
    @MaxLength(100)
    discountPercentage: number;
    finalPrice:number
    @IsMongoId()
    categoryId: Types.ObjectId;


    
}
