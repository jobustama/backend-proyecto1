import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';

@Injectable()
export class HomesService {
  constructor(private prisma: PrismaService) {}

  async create(createHomeDto: CreateHomeDto, userId: number) {
    const home = await this.prisma.home.create({
      data: {
        ...createHomeDto,
        users: {
          create: {
            userId,
            role: 'OWNER',
            status: 'ACCEPTED',
          },
        },
      },
    });
    return home;
  }

  async findAll(userId: number) {
    return this.prisma.home.findMany({
      where: { users: { some: { userId, status: 'ACCEPTED' } } },
      include: { users: true },
    });
  }

  async findOne(id: number, userId: number) {
    const home = await this.prisma.home.findFirst({
      where: { id, users: { some: { userId } } },
      include: {
        users: { include: { user: true } },
        categories: true,
        expenses: true,
      },
    });
    if (!home) throw new NotFoundException('Hogar no encontrado o sin acceso.');
    return home;
  }

  async update(id: number, userId: number, updateDto: UpdateHomeDto) {
    const relation = await this.prisma.userHome.findFirst({
      where: { homeId: id, userId, role: 'OWNER' },
    });
    if (!relation)
      throw new ForbiddenException('Solo el propietario puede modificar el hogar.');

    return this.prisma.home.update({
      where: { id },
      data: updateDto,
    });
  }

  async remove(id: number, userId: number) {
    const relation = await this.prisma.userHome.findFirst({
      where: { homeId: id, userId, role: 'OWNER' },
    });
    if (!relation)
      throw new ForbiddenException('Solo el propietario puede eliminar el hogar.');

    await this.prisma.home.delete({ where: { id } });
    return { message: 'Hogar eliminado correctamente.' };
  }
}
