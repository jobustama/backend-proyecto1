import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { CategoryService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  create(@GetUser('id') userId: number, @Body() dto: CreateCategoryDto) {
    return this.categoryService.create(userId, dto);
  }
  
  @Get()
  findAll(@GetUser('id') userId: number) {
  return this.categoryService.findAll(userId);
}


  /*@Get()
  findAll(@GetUser('id') userId: number, @Query('homeId') homeId?: number) {
    return this.categoryService.findAll(userId, homeId ? +homeId : undefined);
  }*/

  @Patch(':id')
  update(
    @GetUser('id') userId: number,
    @Param('id') id: number,
    @Body() dto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(userId, +id, dto);
  }

  @Delete(':id')
  remove(@GetUser('id') userId: number, @Param('id') id: number) {
    return this.categoryService.remove(userId, +id);
  }
}
