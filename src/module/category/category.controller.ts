
import {
    BadRequestException,
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    Req,
    UseGuards,
} from '@nestjs/common';
import { CategoryService } from './category.service.js';
import { AuthGuardGuard } from '../../common/grud/auth-guard/auth-guard.guard.js';
@Controller('category')
export class CategoryController {
    constructor(
        private readonly categoryService: CategoryService,
    ) { }

    @Get('get-all-categories')
    async getAllCategories() {
        return await this.categoryService.getAllCategories();
    }

    @Post('create-category')
    @UseGuards(AuthGuardGuard)
    async createCategory(@Body() body: any, @Req() req: any) {
        const addCategory = await this.categoryService.createCategory(
            body,
            req.user,
        );

        if (!addCategory) {
            throw new BadRequestException('Category not added');
        }

        return {
            message: 'Category add',
            addCategory,
        };
    }

    @Put('update-category/:categoryId')
    @UseGuards(AuthGuardGuard)
    async updateCategory(
        @Body() body: any,
        @Param('categoryId') categoryId: string,
    ) {
        const updateCategory = await this.categoryService.updateCategory(
            body,
            categoryId,
        );

        if (!updateCategory) {
            throw new BadRequestException('Category not updated');
        }

        return {
            message: 'Category updated',
            updateCategory,
        };
    }

    @Delete('delete-category/:categoryId')
    @UseGuards(AuthGuardGuard)
    async deleteCategory(
        @Param('categoryId') categoryId: string,
    ) {
        const deleteCategory = await this.categoryService.deleteCategory(
            categoryId,
        );

        if (!deleteCategory) {
            throw new BadRequestException('Category not deleted');
        }

        return {
            message: 'Category deleted',
            deleteCategory,
        };
    }
}
