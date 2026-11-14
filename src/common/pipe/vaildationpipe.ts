import { ZodType } from 'zod';

import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

    @Injectable()
    export class CustomValidationPipe implements PipeTransform {

        constructor( private  Schema:ZodType){}
    transform(value: any, metadata: ArgumentMetadata) {

        //console.log({value ,metadata});
       // value.age=value.age*10;
        //if (value.password !== value.confirmpassword) {
           // throw new BadRequestException("pass and confrim donot match")
        //}
        
        console.log(value );
        console.log('PIPE VALUE:', value);
        console.log('PIPE METADATA:', metadata);
        const result = this.Schema.safeParse(value);
        if (!result.success) {
            throw new BadRequestException({
                message:"vaildation error",
                cause:{
                    extra:result.error.issues
                }
            })
        }
        return result.data; // body info
    }
    }
