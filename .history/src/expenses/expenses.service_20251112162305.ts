import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ExpensesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.ExpenseCreateInput) {
    return this.prisma.expense.create({ data });
  }

  async findAll() {
    return this.prisma.expense.findMany({
      include: { category: true },
    });
  }

  async findOne(id: number) {
    return this.prisma.expense.findUnique({
      where: { id },
      include: { category: true },
    });
  }

  async update(id: number, data: Prisma.ExpenseUpdateInput) {
    return this.prisma.expense.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.expense.delete({ where: { id } });
  }
  async findAllByUser(userId: number) {
    return this.prisma.expense.findMany({
      where: { userId },
      include: { category: true },
      orderBy: { date: 'desc' },
    });
  }

  async findFilteredByUser(
    userId: number,
    params: { categoryId?: number; startDate?: string; endDate?: string },
  ) {
    const filters: any = { userId };

    if (params.categoryId) filters.categoryId = params.categoryId;
    if (params.startDate || params.endDate) {
      filters.date = {};
      if (params.startDate) filters.date.gte = new Date(params.startDate);
      if (params.endDate) filters.date.lte = new Date(params.endDate);
    }

    return this.prisma.expense.findMany({
      where: filters,
      include: { category: true },
      orderBy: { date: 'desc' },
    });
  }

  async findOneByUser(id: number, userId: number) {
    return this.prisma.expense.findFirst({
      where: { id, userId },
      include: { category: true },
    });
  }

  async updateByUser(id: number, userId: number, data: any) {
    return this.prisma.expense.updateMany({
      where: { id, userId },
      data,
    });
  }

  async removeByUser(id: number, userId: number) {
    return this.prisma.expense.deleteMany({
      where: { id, userId },
    });
  }
  async findAllByHome(userId: number, homeId: number) {
    const member = await this.prisma.userHome.findUnique({
      where: { homeId_userId: { userId, homeId } },
    });
    if (!member) throw new ForbiddenException('No perteneces a este hogar');
    return this.prisma.expense.findMany({
      where: { homeId },
      include: { category: true, user: true },
      orderBy: { date: 'desc' },
    });
  }

  // 🔹 Total general de gastos
  async getTotalExpenses(userId: number) {
    const result = await this.prisma.expense.aggregate({
      _sum: { amount: true },
      where: { userId },
    });
    return { total: result._sum.amount || 0 };
  }

  // 🔹 Total por categoría
  async getTotalByCategory(userId: number) {
    const result = await this.prisma.expense.groupBy({
      by: ['categoryId'],
      _sum: { amount: true },
      where: { userId },
    });

    // opcional: incluir nombre de categoría
    const categories = await Promise.all(
      result.map(async (item) => {
        // 👇 si categoryId es null, evita el findUnique
        if (!item.categoryId) {
          return {
            categoryId: null,
            categoryName: 'Sin categoría',
            total: item._sum.amount || 0,
          };
        }

        const category = await this.prisma.category.findUnique({
          where: { id: item.categoryId }, // ahora siempre number
        });

        return {
          categoryId: item.categoryId,
          categoryName: category?.name || 'Sin categoría',
          total: item._sum.amount || 0,
        };
      }),
    );

    return categories;
  }

  // 🔹 Total por rango de fechas
  async getTotalByDateRange(userId: number, startDate: Date, endDate: Date) {
    const result = await this.prisma.expense.aggregate({
      _sum: { amount: true },
      where: {
        userId,
        date: { gte: startDate, lte: endDate },
      },
    });
    return { total: result._sum.amount || 0 };
  }

  // 🔹 Total de gastos por hogar
  async getTotalByHome(userId: number, homeId: number) {
    // Verifica si el usuario pertenece al hogar
    const member = await this.prisma.userHome.findUnique({
      where: { homeId_userId: { userId, homeId } },
    });
    if (!member) throw new ForbiddenException('No perteneces a este hogar');

    // Suma los gastos del hogar
    const total = await this.prisma.expense.aggregate({
      where: { homeId },
      _sum: { amount: true },
    });

    return { homeId, total: total._sum.amount ?? 0 };
  }

  // 🔹 Total de gastos por categoría dentro de un hogar
  async getTotalByHomeAndCategory(userId: number, homeId: number) {
    const member = await this.prisma.userHome.findUnique({
      where: { homeId_userId: { userId, homeId } },
    });
    if (!member) throw new ForbiddenException('No perteneces a este hogar');

    const totals = await this.prisma.expense.groupBy({
      by: ['categoryId'],
      where: { homeId },
      _sum: { amount: true },
    });

    // Traemos los nombres de las categorías
    const categories = await this.prisma.category.findMany({
      where: { id: { in: totals.map((t) => t.categoryId!) } },
      select: { id: true, name: true },
    });

    const result = totals.map((t) => ({
      category:
        categories.find((c) => c.id === t.categoryId)?.name ?? 'Sin categoría',
      total: t._sum.amount ?? 0,
    }));

    return { homeId, totals: result };
  }

  // 🔹 Total de gastos por rango de fechas dentro de un hogar
  async getTotalByHomeDateRange(
    userId: number,
    homeId: number,
    startDate: Date,
    endDate: Date,
  ) {
    const member = await this.prisma.userHome.findUnique({
      where: { homeId_userId: { userId, homeId } },
    });
    if (!member) throw new ForbiddenException('No perteneces a este hogar');

    const total = await this.prisma.expense.aggregate({
      where: {
        homeId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      _sum: { amount: true },
    });

    return {
      homeId,
      startDate,
      endDate,
      total: total._sum.amount ?? 0,
    };
  }
}
