import { Args, Context, Mutation, Query, Resolver } from "@nestjs/graphql";
import { InjectModel } from "@nestjs/mongoose";
import { Cart } from "../../database/model/cart.model.js";
import { Model } from "mongoose";
import { UseGuards, Req } from '@nestjs/common';
import { AuthGuardGuard } from "../../common/grud/auth-guard/auth-guard.guard.js";
import { CartDto, CreateCartDto, CreateCartProductDto } from "./dto/cart.dto.js";



@Resolver()
export class CartResolver {
    constructor (
        @InjectModel(Cart.name) private readonly cartModel :Model<Cart>
    ) {}

        @UseGuards(AuthGuardGuard)
        @Mutation(() => CartDto)
        async createCart(
        @Args( 'products' , { type :()=> [CreateCartProductDto]} ) products: CreateCartProductDto[],
        @Context('req') req:any //req.user
    ) {
        console.log(products);
        let createCart = await this.cartModel.create({
            products,
            createdBy: req.user
        })
        return createCart
        }

        @Query(()=> [CartDto])
        async getAllCarts() {
            const carts =await this.cartModel.find()
            return carts
        }

        

}
