import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  // Crear categoría personal o del hogar
  async create(userId: number, dto: CreateCategoryDto) {
    // Si tiene homeId, validar que el usuario pertenezca al hogar
    if (dto.homeId) {
      const isMember = await this.prisma.userHome.findFirst({
        where: { userId, homeId: dto.homeId, status: 'ACCEPTED' },
      });
      if (!isMember)
        throw new ForbiddenException('No perteneces a este hogar.');
    }

    return this.prisma.category.create({
      data: {
        name: dto.name,
        userId,
        homeId: dto.homeId || null,
      },
    });
  }
  // categories.service.ts
  async findAll(userId: number) {
    return this.prisma.category.findMany({
      where: { userId },
    });
  }

  // Listar categorías personales y de hogar (filtrado)
  /* async findAll(userId: number, homeId?: number) {
    const where = homeId
      ? { homeId, userId } // categorías del hogar (del mismo usuario)
      : { homeId: null, userId }; // personales

    return this.prisma.category.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }*/

  // Actualizar categoría
  async update(userId: number, id: number, dto: UpdateCategoryDto) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException('Categoría no encontrada.');

    if (category.userId !== userId)
      throw new ForbiddenException('No puedes modificar esta categoría.');

    return this.prisma.category.update({
      where: { id },
      data: dto,
    });
  }

  // Eliminar categoría
  async remove(userId: number, id: number) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException('Categoría no encontrada.');

    if (category.userId !== userId)
      throw new ForbiddenException('No puedes eliminar esta categoría.');

    return this.prisma.category.delete({ where: { id } });
  }
}
