import { AuthService } from './auth.servies.js';
import {Body,ConflictException,Controller, Post,Put,UnsupportedMediaTypeException,UploadedFile, UseInterceptors,} from "@nestjs/common";
import { CustomValidationPipe } from '../../common/pipe/vaildationpipe.js';
import { registerSchema } from './auth.vaildation.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import type { I_registerDTO } from './dto/register.dto.js';




@Controller('/auth')
export class AuthControllier {
    constructor(
        private readonly authService: AuthService,
    ) {}



        @Post('login')
 
         async login(@Body() body: any) {
            const data = await this.authService.login(body);
            return data;
        }

       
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

   
        @Put('/verify')
        async verify (@Body() body:any){
            let data = await this.authService.verify(body)
            return data

        }

    }




