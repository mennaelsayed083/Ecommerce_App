import { BadRequestException, Injectable, NotAcceptableException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Brand } from '../../database/model/brand.model.js';
import { IBrand } from '../../common/interfaces/brand.interface.js';
import { createBrotliDecompress } from 'zlib';

@Injectable()
export class BrandService {
    constructor(
        @InjectModel(Brand.name)
        private readonly model:Model<IBrand>
){}

    async getAllBrands() {
        let data = await this.model.find()
        return data
    }

    async createBrand(body: any , userId:any) {
        let {name}=body
        let addBrand = await this.model.create({name,createdBy:userId});
        if (addBrand) {
            return {message :" brand added" , addBrand }
        }else{
            throw new BadRequestException("brand not added")
        }
        
    }

    async updateBrand(body:any ,brandId:string) {
        let {name} = body
        let updatedBrand = await this.model.findByIdAndUpdate(brandId,{name},{ returnDocument: 'after' })
        if (!updatedBrand) {
            throw new NotAcceptableException("brand not updated")
        }else {
            return {message:"brand updated" , updatedBrand}
        }
    }

    async deleteBrand(brandId:string) {
        let deleteBrand = await this.model.findByIdAndDelete(brandId)
        if (!deleteBrand) {
            throw new NotAcceptableException("brand not found")
        }else {
            return {message:"brand deleted" , deleteBrand}
        }
    }

}
