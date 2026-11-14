import {
    InputType,
    Field,
    ObjectType,
    ID,
    Int,
    ArgsType
} from '@nestjs/graphql';

import { GetCategoryGqlDto } from '../../category/dto/category.dto.js';
import { IsInt, IsOptional, Min } from 'class-validator';


@InputType()
export class ProductDTO {

    @Field(() => String)
    name: string;

    @Field(() => String)
    email: string;
}


@ObjectType()
export class GetProductDto {

    @Field(() => ID)
    _id: string;

    @Field(() => String)
    name: string;

    @Field(() => String)
    description: string;

    @Field(() => GetCategoryGqlDto, { name: 'categoryId' })
    categoryId: GetCategoryGqlDto;
}


@ArgsType()
export class PagenationGQLDto {

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    @Min(1)
    page?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    @Min(1)
    limit?: number;

    @Field(() => Int, { nullable: true })
    @IsInt()
    @IsOptional()
    @Min(1)
    size?: number;
}