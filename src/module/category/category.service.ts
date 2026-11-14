import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category } from '../../database/model/category.model.js';
import { ICategory } from '../../common/interfaces/category.interface.js';


@Injectable()
export class CategoryService {

constructor(
        @InjectModel(Category.name)
        private readonly model: Model<ICategory>,
    ) { }

    async getAllCategories() {
        return await this.model.find();
    }

    async createCategory(body: any, userId: any) {
        return await this.model.create({
            name: body.name,
            image: body.image,
            createdBy: userId,
        });
    }

    async updateCategory(body: any, categoryId: string) {
        return await this.model.findByIdAndUpdate(
            categoryId,
            body,
            {  returnDocument: 'after' },
        );
    }

    async deleteCategory(categoryId: string) {
        return await this.model.findByIdAndDelete(categoryId);
    }

}
