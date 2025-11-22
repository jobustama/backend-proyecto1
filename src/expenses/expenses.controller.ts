import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  // 🔹 Crear gasto personal o de hogar
  @Post()
  async create(@Body() data: any, @GetUser() user: any) {
    return this.expensesService.create({
      title: data.title,
      amount: data.amount,
      description: data.description,
      date: data.date ? new Date(data.date) : new Date(),
      category: { connect: { id: data.categoryId } },
      user: { connect: { id: user.id } },
      ...(data.homeId && { home: { connect: { id: data.homeId } } }),
    });
  }

  // 🔹 Listar todos los gastos personales
  @Get()
  findAll(@GetUser() user: any) {
    return this.expensesService.findAllByUser(user.id);
  }

  // 🔹 Filtrar gastos personales (por categoría o rango de fechas)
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

  // 🔹 Obtener un gasto específico del usuario
  @Get(':id')
  findOne(@Param('id') id: string, @GetUser() user: any) {
    return this.expensesService.findOneByUser(+id, user.id);
  }

  // 🔹 Actualizar un gasto del usuario
  @Put(':id')
  update(@Param('id') id: string, @Body() data: any, @GetUser() user: any) {
    return this.expensesService.updateByUser(+id, user.id, data);
  }

  // 🔹 Eliminar un gasto del usuario
  @Delete(':id')
  remove(@Param('id') id: string, @GetUser() user: any) {
    return this.expensesService.removeByUser(+id, user.id);
  }

  // 🔹 Gastos por hogar (solo miembros autorizados)
  @Get('home/:homeId')
  findAllByHome(@Param('homeId') homeId: string, @GetUser() user: any) {
    return this.expensesService.findAllByHome(user.id, +homeId);
  }

  // ============================
  // 🔸 Totales y estadísticas
  // ============================

  // Total general del usuario
  @Get('totals/general')
  getTotal(@GetUser() user: any) {
    return this.expensesService.getTotalExpenses(user.id);
  }

  // Total por categoría (usuario)
  @Get('totals/category')
  getTotalByCategory(@GetUser() user: any) {
    return this.expensesService.getTotalByCategory(user.id);
  }

  // Total por rango de fechas (usuario)
  @Get('totals/date-range')
  getTotalByDateRange(
    @GetUser() user: any,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return this.expensesService.getTotalByDateRange(user.id, start, end);
  }

  // Total de gastos por hogar
  @Get('totals/home/:homeId')
  getTotalByHome(@Param('homeId') homeId: string, @GetUser() user: any) {
    return this.expensesService.getTotalByHome(user.id, +homeId);
  }

  // Total por categoría dentro de un hogar
  @Get('totals/home/:homeId/category')
  getTotalByHomeAndCategory(@Param('homeId') homeId: string, @GetUser() user: any) {
    return this.expensesService.getTotalByHomeAndCategory(user.id, +homeId);
  }

  // Total por rango de fechas dentro de un hogar
  @Get('totals/home/:homeId/date-range')
  getTotalByHomeDateRange(
    @Param('homeId') homeId: string,
    @GetUser() user: any,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return this.expensesService.getTotalByHomeDateRange(user.id, +homeId, start, end);
  }
}
