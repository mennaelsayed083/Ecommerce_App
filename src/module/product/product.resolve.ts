
import { Resolver ,Query, Mutation, Args } from "@nestjs/graphql";
import { InjectModel } from "@nestjs/mongoose";
import { Product } from "../../database/model/product.model.js";
import { IProduct } from "../../common/interfaces/product.interface.js";
import { Model } from "mongoose";
import { GetProductDto, PagenationGQLDto } from "./dto/product.dto.js";
import { UseGuards } from "@nestjs/common";
import { AuthGuardGuard } from "../../common/grud/auth-guard/auth-guard.guard.js";



@Resolver()
export class ProductResolver {

    constructor(
    @InjectModel(Product.name)
        private readonly productModel: Model<IProduct>
    ){}

    @Query(() => String, {
        name: 'welcome',
        description: 'welcome GraphQL',
        nullable: false, })
        welcome(
            @Args('name', { type: () => String }) name:string,
            @Args('email', { type: () => String}) email:string,

        ): string 
            {
            return 'Welcome gql';
        }


@UseGuards(AuthGuardGuard)
@Query(() => [GetProductDto], {  name: 'getproducts', })
    async  getAllProducts(
        @Args() args:PagenationGQLDto
    ) {
        let products = await this.productModel.find({}).populate("categoryId" , "name _id")
        return products
    }

    // @Mutation(() => String)
    // welcomeMutation():string {
    //     return "Welcome";
    // }

}