import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, Req, UploadedFiles } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { AuthGuardGuard } from '../../common/grud/auth-guard/auth-guard.guard.js';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @UseInterceptors(FileFieldsInterceptor([
            { name: 'image', maxCount: 1 },
            { name: 'gallary', maxCount: 10 },
  ]))
  @UseGuards(AuthGuardGuard)
  create(
    @Body() body: CreateProductDto,
    @Req() req: any,
    @UploadedFiles() files: { image?: Express.Multer.File[]; gallary?: Express.Multer.File[] }
  ) {
    console.log('USER:', req.user);
    console.log('FILES:', files);
    return this.productService.create(body, req.user, {
      image: files?.image,
      gallary: files?.gallary,
    });
  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body:any) {
    return this.productService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(+id);
  }
}
