import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CartService } from './cart.service.js';
import { CartController } from './cart.controller.js';
import { CartResolver } from './cart.resolver.js';
import { Cart, CartSchema } from '../../database/model/cart.model.js';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Cart.name,
                schema: CartSchema,
            },
        ]),
    ],
    providers: [CartService, CartResolver],
    controllers: [CartController],
})
export class CartModule {}


