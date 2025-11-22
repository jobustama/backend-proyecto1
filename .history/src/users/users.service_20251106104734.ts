import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Crea un usuario: recibe Prisma.UserCreateInput o DTO equivalente
  async createUser(data: Prisma.UserCreateInput): Promise<Partial<User>> {
    // verifica si ya existe por email
    const exists = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (exists) throw new ConflictException('Email ya registrado');

    // hashear contraseña
    const hashed = await bcrypt.hash((data as any).password, 10);

    const user = await this.prisma.user.create({
      data: {
        ...data,
        password: hashed,
      },
      // evita devolver contraseña por si se usa aquí
      select: { id: true, name: true, email: true, createdAt: true, updatedAt: true },
    });

    return user;
  }

  // Listar usuarios (sin passwords)
  async findAll(): Promise<Partial<User>[]> {
    return this.prisma.user.findMany({
      select: { id: true, name: true, email: true, createdAt: true },
    });
  }

  // Buscar por email (devuelve todo, incluido password, para uso interno)
  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
