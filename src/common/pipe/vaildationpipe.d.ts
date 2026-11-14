import { ZodType } from 'zod';
import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
export declare class CustomValidationPipe implements PipeTransform {
    private Schema;
    constructor(Schema: ZodType);
    transform(value: any, metadata: ArgumentMetadata): any;
}
