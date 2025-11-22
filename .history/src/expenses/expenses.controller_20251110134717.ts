import { Controller, Get, Post, Body, Param, Delete, Put, Query, UseGuards } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  create(@Body() data: any, @GetUser() user: any) {
    return this.expensesService.create({
      title: data.title,
      amount: data.amount,
      description: data.description,
      date: data.date ? new Date(data.date) : new Date(),
      category: { connect: { id: data.categoryId } },
      user: { connect: { id: user.id } }, // 🔥 conecta con el usuario autenticado
    });
  }

  @Get()
  findAll(@GetUser() user: any) {
    return this.expensesService.findAllByUser(user.id);
  }

  @Get('filter')
  findFiltered(
    @GetUser() user: any,
    @Query('categoryId') categoryId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.expensesService.findFilteredByUser(user.id, {
      categoryId: categoryId ? Number(categoryId) : undefined,
      startDate,
      endDate,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string, @GetUser() user: any) {
    return this.expensesService.findOneByUser(+id, user.id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any, @GetUser() user: any) {
    return this.expensesService.updateByUser(+id, user.id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @GetUser() user: any) {
    return this.expensesService.removeByUser(+id, user.id);
  }
}
