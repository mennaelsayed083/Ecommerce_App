
import {
    Field,
    ID,
    InputType,
    Int,
    ObjectType,
} from "@nestjs/graphql";

@ObjectType()
export class CartDto {

    @Field(() => ID, { nullable: true })
    _id: string;

    @Field(() => ID, { nullable: true })
    createdBy: string;

    @Field(() => Date, { nullable: true })
    createdAt: Date;

    @Field(() => Date, { nullable: true })
    updatedAt: Date;

    @Field(() => [CartProductDto], { nullable: true })
    products: CartProductDto[];
}

@ObjectType()
export class CartProductDto {

    @Field(() => ID, { nullable: true })
    productId: string;

    @Field(() => Int, { nullable: true })
    quantity: number;
}

@InputType()
export class CreateCartDto {

    @Field(() => [CreateCartProductDto])
    products: CreateCartProductDto[];
}

@InputType()
export class CreateCartProductDto {

    @Field(() => ID)
    productId: string;

    @Field(() => Int, { defaultValue: 1 })
    quantity: number;
}

