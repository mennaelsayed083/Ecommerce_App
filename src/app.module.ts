
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './module/auth/auth.modules.js';
import { UserModule } from './module/user/user.module.js';
import { CacheModule } from '@nestjs/cache-manager';
import { BrandModule } from './module/brand/brand.module.js';
import { CategoryModule } from './module/category/category.module.js';
import { ProductModule } from './module/product/product.module.js';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { CartModule } from './module/cart/cart.module.js';
import { CouponModule } from './coupon/coupon.module.js';

@Module({
    controllers: [AppController ],

    providers: [AppService],

    imports: [
        ConfigModule.forRoot({
            envFilePath: ['.env.dev', '.env.prod'],
            isGlobal: true,
        }),

        CacheModule.register({ isGlobal: true, ttl: 60000, max: 100, }),

        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],

            useFactory: (configService: ConfigService) => ({
                uri: configService.get<string>('DATABASE_URL'),

                connectionFactory: (connection) => {
                    connection.on('connected', () => {
                        console.log('MongoDB connected successfully');
                    });

                    connection.on('error', (error: Error) => {
                        console.error(
                            'MongoDB connection error:',
                            error.message,
                        );
                    });

                    return connection;
                },
            }),
        }),

        GraphQLModule.forRoot<ApolloDriverConfig>({
            driver: ApolloDriver,
            autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
            graphiql:true,
            
        }),

        AuthModule,
        UserModule,
        BrandModule,
        CategoryModule,
        ProductModule,
        CartModule,
        CouponModule,
        
    ],
})
export class AppModule {}



