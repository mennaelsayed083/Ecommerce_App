
import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Brand } from '../../database/model/brand.model.js';
import { Category } from '../../database/model/category.model.js';
import { Product } from '../../database/model/product.model.js';
import { randomUUID } from 'node:crypto';
import { S3Service } from '../../common/services/s3/s3.service.js';

@Injectable()
export class ProductService {

    constructor(
        @InjectModel(Brand.name) private readonly brandModel: Model<Brand>,
        @InjectModel(Category.name) private readonly categoryModel: Model<Category>,

        @InjectModel(Product.name)
        private readonly productModel: Model<Product>,
        private readonly s3Service: S3Service,
    ) {}

    async create(
        body: CreateProductDto,
        user: any,
        files: {  image?: Express.Multer.File[]; gallary?: Express.Multer.File[];} ) {

        const { name, description,  originalPrice,  salePrice,  stock,  discountPercentage ,categoryId,  brandId, } = body;
        if (!user?._id) {
            throw new BadRequestException(  'Authenticated user not found', );
        }
        if (!files?.image?.length) {
            throw new BadRequestException(  'Product image is required', );
        }
        if (
            !Types.ObjectId.isValid(brandId) ||
            !Types.ObjectId.isValid(categoryId)
        ) {
            throw new BadRequestException(   'Invalid brand or category ID', );
        }
        const brandId1 = new Types.ObjectId(brandId);
        const categoryId1 = new Types.ObjectId(categoryId);

        const existBrand = await this.brandModel.findById(brandId1);
        if (!existBrand) {
            throw new NotFoundException('Brand not found');
        }
        const existCategory =
            await this.categoryModel.findById(categoryId1);
        if (!existCategory) {
            throw new NotFoundException('Category not found');
        }

        
        const finalPrice = salePrice? Number(  Number(originalPrice) -  (Number(originalPrice) * Number(discountPercentage)) / 100  ) : Number(originalPrice);
        const productId = randomUUID().slice(0, 6);
        const uploadedKeys: string[] = [];
        try {
            const uploadedImage = await this.s3Service.uploadImage(   files.image[0], `products/${productId}`, );
            uploadedKeys.push(uploadedImage.key);

            const uploadedGallery: { key: string;  url: string;  }[] = [];
            if (files.gallary?.length) {
                for (const item of files.gallary) {
                    const uploaded = await this.s3Service.uploadImage( item , `products/${productId}/gallery`, );
                    uploadedGallery.push(uploaded);
                    uploadedKeys.push(uploaded.key);
                }
            }

            
            const addedProduct = await this.productModel.create({ name,  description, originalPrice,  salePrice,   stock,  discountPercentage,
                finalPrice,
                categoryId: categoryId1,
                brandId: brandId1,
                image: uploadedImage.key,
                gallary: uploadedGallery.map(
                    item => item.key,
                ),
                productId,
                createdBy: user._id,
            });

            
            return {
                message: 'Product added successfully',
                addedProduct: { ...addedProduct.toObject(), image: uploadedImage.url,gallary: uploadedGallery.map( item => item.url, ), },
            };

        } catch (error) {
            for (const key of uploadedKeys) {
                try {
                    await this.s3Service.deleteImage(key);
                } catch (deleteError) {
                    console.error(
                        'Failed to cleanup S3 image:', key,deleteError,); 
                }
            }

            throw error;
        }
    }



  findAll() {
    return `This action returns all product`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  async update(id: number, body: any) {
    let { name } = body;
    let exsistedProduct = await this.productModel.findById(id);
    if (!exsistedProduct) {
        throw new NotFoundException('product not found');
    }
    let updateProduct = await this.productModel.findByIdAndUpdate( id, body, { new: true } );
    if (updateProduct) {
      return updateProduct;
    } else{
      throw new BadRequestException('Product not found');
    }
    
}

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
