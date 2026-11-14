

import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import bcrypt from 'bcryptjs';

import { TokenService } from '../../common/services/token service/token.service.js';
import { RedisService } from '../../common/services/redis service/redis.service.js';
import { S3Service } from '../../common/services/s3/s3.service.js';
//import { EmailService } from '../../common/services/email service/email.service';
import { MainService } from '../../common/services/mainService.js';
import { User } from '../../database/model/user.model.js';

const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(password, 10);
};

@Injectable()
export class AuthService {
    constructor(
        private readonly tokenService: TokenService,
        private readonly redisService: RedisService,
        private readonly s3Service: S3Service,
        private readonly mainService: MainService,
       // private readonly emailService: EmailService,

        @InjectModel(User.name)
        private readonly userModel: Model<User>,
    ) {
        console.log('Database:', this.userModel.db.name);
        console.log('Collection:', this.userModel.collection.name);
    }



    async login(body: any) {
        const { email, password } = body;
        const userData = await this.userModel.findOne({ email });
        if (!userData) {
            throw new NotFoundException('user not found');
        }
        
        const isMatchPassword = await bcrypt.compare(password, userData.password);
        if (!isMatchPassword) {
            throw new BadRequestException('invalid password');
        }
        const { accessToken, refreshToken } =
            await this.tokenService.generateToken(userData);
        return {
            message: 'user login',
            accessToken,
            refreshToken,
        };
    }


    async signup(data: any) {
        const { name, email, password, phone } = data;
        const existedUser = await this.userModel.findOne({ email });
        if (existedUser) {
            throw new ConflictException('user already exists');
        }
        const hashedPassword = await hashPassword(password);
        if (!hashedPassword) {
            throw new BadRequestException('invalid password');
        }
        const otp = Math.floor(1000 + Math.random() * 9000);
        await this.mainService.sendEmail({
            to: email,
            subject: 'otp',
            text: `your otp id ${otp}`,
        });
        const user = await this.userModel.insertOne({
            name,
            email,
            password: hashedPassword,
            phone,
        });
        await this.redisService.set({
            key: `otp:${user._id}`,
            value: otp,
            ttl: 60,
        });
        return {
            message: 'user added and otp sent to him',
            user,
        };
    }

    async logout(userId: string, token: string) {
        const key = this.redisService.createRevokeToken({
            userId: new Types.ObjectId(userId),
            token,
        });

        await this.redisService.set({
            key,
            value: true,
            ttl: 60 * 30,
        });

        return {
            message: 'User logout successfully',
        };
    }

    async verify(body: any) {
        const { email, otp } = body;
        const userData = await this.userModel.findOne({ email });
        if (!userData) {
            throw new NotFoundException('email not found');
        }

        const redisOtp = await this.redisService.get(`otp:${userData._id}`);
        if (redisOtp != otp) {
            throw new NotFoundException('invaild otp');
        }

        userData.isVerified =true
        await userData.save()

        return {
            message: 'user verified successfully',
        };
    }


}
