import { AuthService } from './auth.servies.js';
import {Body,ConflictException,Controller, Post,Put,UnsupportedMediaTypeException,UploadedFile, UseInterceptors,} from "@nestjs/common";
//import { BadRequestException} from '@nestjs/common';
//import type { Request, Response } from 'express';
import { CustomValidationPipe } from '../../common/pipe/vaildationpipe.js';
import { registerSchema } from './auth.vaildation.js';
//import { LogginInterceptor } from '../../loggin/loggin.interceptor.js';
//import { TokenService } from '../../common/services/token service/token.service.js';
//import { RedisService } from '../../common/services/redis service/redis.service.js';
//import { AuthGuardGuard } from '../../common/grud/auth-guard/auth-guard.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import type { I_registerDTO } from './dto/register.dto.js';




@Controller('/auth')
export class AuthControllier {
    constructor(
        private readonly authService: AuthService,
    ) {}


    // GET >> 200
    // @HttpCode(204)

    // @HttpCode(HttpStatus.ACCEPTED) // Can control the response status code

    // @Get('/login')
    // @UseGuards(AuthGuardGuard)

    // login() {
    //     let data = this.authService.login();
    //     return data;
    // };


    // POST >> 201

    // @HttpCode(HttpStatus.CREATED)
    // @Post('/register/:id')

    // register(
    //     @Body() body: any,
    //     @Param() params: any,

    //     @Req() req: Request,
    //     @Res() res: Response,

    //     @Body("age", ParseIntPipe) age: number, // Parse age as a number

    //     @Body("age", ParseArrayPipe) age: number[], // Accept an array of numbers

    //     @Body("age", new ParseArrayPipe({
    //         items: ParseIntPipe,
    //     })) age: number[],

    //     @Body("age", new ParseEnumPipe({
    //         enum: [1, 2, 3, 4],
    //     })) age: number,

    //     @Body("age", new ParseIntPipe({
    //         errorHttpStatusCode: 404,
    //         exceptionFactory(error) {
    //             throw new ConflictException("age must be num");
    //         },
    //     })) age: number,

    //     @Body(new CustomValidationPipe(registerSchema)) body: any
    // ) {

    //     console.log(body);

    //     let { id } = params;
    //     console.log(id);

    //     let data = this.authService.signup(body);

    //     console.log(req.body);

    //     let data = this.authService.signup(req.body);

    //     return data;

    //     // When using @Res(), you can send the response manually
    //     // Do not use res.json() and return another response normally
    //     // res.json({ message: 'User registered successfully', data: data });

    // };


    /////////////////////////////

        //1

        @Post('login')
        // @UseGuards(AuthGuardGuard)
         async login(@Body() body: any) {
            const data = await this.authService.login(body);
            return data;
        }

        //2

        @Post('/register')
        @UseInterceptors(
        FileInterceptor('image', {
        storage: memoryStorage(),
        fileFilter: (req, file, callback) => {
            if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
            return callback(
                new UnsupportedMediaTypeException('only jpg and png accepted' ),false, );
            }
            callback(null, true);
            },
            limits: {
                fileSize: 5 * 1024 * 1024,
            },
            }),
        )
        register(
            @Body(new CustomValidationPipe(registerSchema))  body: I_registerDTO,
            @UploadedFile() file: any //Express.Multer.File,
        ) {
            const data = this.authService.signup(body);
            return data;
        }

        //3
        @Put('/verify')
        async verify (@Body() body:any){
            let data = await this.authService.verify(body)
            return data

        }

    }




