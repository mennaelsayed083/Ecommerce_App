var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ZodType } from 'zod';
import { Injectable, BadRequestException } from '@nestjs/common';
let CustomValidationPipe = class CustomValidationPipe {
    Schema;
    constructor(Schema) {
        this.Schema = Schema;
    }
    transform(value, metadata) {
        console.log(value);
        const result = this.Schema.safeParse(value);
        if (!result.success) {
            throw new BadRequestException({
                message: "vaildation error",
                cause: {
                    extra: result.error.issues
                }
            });
        }
        return value;
    }
};
CustomValidationPipe = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ZodType])
], CustomValidationPipe);
export { CustomValidationPipe };
//# sourceMappingURL=vaildationpipe.js.map