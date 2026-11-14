import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { BrandService } from './brand.service.js';
import { AuthGuardGuard } from '../../common/grud/auth-guard/auth-guard.guard.js';

@Controller('brand')
export class BrandController {
    constructor(private readonly brandService: BrandService) {}

    @Get('/get-all-brands')
    async getAllBrands() {
        let data= await this.brandService.getAllBrands();
        return data
    }

    @UseGuards(AuthGuardGuard)
    @Post('/create-brand')
    async createBrand(
        @Body () body :any , @Req() req:any
    ) {
        let {name ,createdBy } = body
        let addBrand= await this.brandService.createBrand(body ,req.user)
        if (addBrand) {
            return {message:"Brand add" ,addBrand}
        }else{
            throw new BadRequestException("brand not added")
        }
        
    }

    @UseGuards(AuthGuardGuard)
    @Put('/update-brand/:brandId')
    async updateBrands(@Body() body:any , @Param() params:any) {
        let data = await this.brandService.updateBrand(body,params.brandId)
        return data
    }

    @UseGuards(AuthGuardGuard)
    @Delete('/delete-brand/:brandId')
    async deleteBrands( @Param() param:any) {
        let data = await this.brandService.deleteBrand(param.brandId)
        return data
    }


    
}

