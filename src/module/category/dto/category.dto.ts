
import { z } from 'zod';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export const createCategorySchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    image: z.string().optional(),
});

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;

export const updateCategorySchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long').optional(),
    image: z.string().optional(),
});

export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>;

@ObjectType()
export class GetCategoryGqlDto {

    @Field(() => ID)
    _id: string;

    @Field(() => String)
    name: string;

//     @Field(() => String, { nullable: true })
//     image?: string;

}