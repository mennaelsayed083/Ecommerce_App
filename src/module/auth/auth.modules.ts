



import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { AuthControllier } from "./auth.controller.js";
import { AuthService } from "./auth.servies.js";

import { User, userSchema } from "../../database/model/user.model.js";
import { MainModule } from '../../common/services/main.module.js';
import { RedisModule } from "../../common/services/redis service/redis.module.js";
import { TokenModule } from "../../common/services/token service/token.module.js";
import { S3Module } from "../../common/services/s3/s3.module.js";

@Module({
    imports: [
        RedisModule,
        TokenModule,
        S3Module,
        MainModule,
        MongooseModule.forFeature([
            {
                name: User.name,
                schema: userSchema,
            },
        ]),
    ],

    controllers: [AuthControllier],

    providers: [AuthService],
})
export class AuthModule {}
