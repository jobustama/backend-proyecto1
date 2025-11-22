import { Controller, Get, Post, Body, Param, Delete, Put, Query, UseGuards, Req } from '@nestjs/common';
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
    user: { connect: { id: user.id } },
    ...(data.homeId && { home: { connect: { id: data.homeId } } }), //  agrega si viene homeId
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
  @Get('home/:homeId')
  findAllByHome(@Param('homeId') homeId: string, @GetUser() user: any) {
  return this.expensesService.findAllByHome(user.id, +homeId);
}

  // 🔹 Total general
  @Get('total')
  async getTotal(@Req() req) {
    const userId = req.user.id;
    return this.expensesService.getTotalExpenses(userId);
  }

  // 🔹 Total por categoría
  @Get('total/category')
  async getTotalByCategory(@Req() req) {
    const userId = req.user.id;
    return this.expensesService.getTotalByCategory(userId);
  }

  // 🔹 Total por rango de fechas
  @Get('total/date-range')
  async getTotalByDateRange(
    @Req() req,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const userId = req.user.id;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return this.expensesService.getTotalByDateRange(userId, start, end);
  }

  //  Total de gastos por hogar
@Get('total/home/:homeId')
async getTotalByHome(@Param('homeId') homeId: string, @Req() req) {
  const userId = req.user.id;
  return this.expensesService.getTotalByHome(userId, Number(homeId));
}

//  Total de gastos por categoría dentro de un hogar
@Get('total/home/:homeId/category')
async getTotalByHomeAndCategory(@Param('homeId') homeId: string, @Req() req) {
  const userId = req.user.id;
  return this.expensesService.getTotalByHomeAndCategory(userId, Number(homeId));
}

//  Total de gastos por rango de fechas dentro de un hogar
@Get('total/home/:homeId/date-range')
async getTotalByHomeDateRange(
  @Param('homeId') homeId: string,
  @Req() req,
  @Query('startDate') startDate: string,
  @Query('endDate') endDate: string,
) {
  const userId = req.user.id;
  const start = new Date(startDate);
  const end = new Date(endDate);
  return this.expensesService.getTotalByHomeDateRange(userId, Number(homeId), start, end);
}

  

}
