import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { InviteUserDto } from './dto/invite-user.dto';
import { UpdateInviteStatusDto } from './dto/update-invite-status.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';

@Injectable()
export class UserHomeService {
  constructor(private prisma: PrismaService) {}

  // Invitar a un usuario al hogar
  async inviteUser(userId: number, dto: InviteUserDto) {
    const invitedUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!invitedUser) throw new NotFoundException('El usuario no existe.');

    const existing = await this.prisma.userHome.findUnique({
      where: {
        homeId_userId: { userId: invitedUser.id, homeId: dto.homeId },
      },
    });
    if (existing) throw new ForbiddenException('El usuario ya pertenece o fue invitado a este hogar.');

    return this.prisma.userHome.create({
      data: {
        userId: invitedUser.id,
        homeId: dto.homeId,
        role: 'MEMBER',
        status: 'PENDING',
      },
    });
  }

  // Aceptar o rechazar una invitación
  async updateInviteStatus(userId: number, dto: UpdateInviteStatusDto) {
    const invite = await this.prisma.userHome.findFirst({
      where: { userId, status: 'PENDING' },
    });
    if (!invite) throw new NotFoundException('No hay invitaciones pendientes.');

    return this.prisma.userHome.update({
      where: { homeId_userId: { userId, homeId: invite.homeId } },
      data: { status: dto.status },
    });
  }

  // Cambiar rol de miembro (solo el OWNER puede hacerlo)
  async updateRole(homeId: number, memberId: number, userId: number, dto: UpdateMemberRoleDto) {
    const owner = await this.prisma.userHome.findFirst({
      where: { homeId, userId, role: 'OWNER' },
    });
    if (!owner) throw new ForbiddenException('Solo el propietario puede cambiar roles.');

    if (memberId === userId)
      throw new ForbiddenException('No puedes cambiar tu propio rol.');

    return this.prisma.userHome.update({
      where: {homeId_userId: { userId: memberId, homeId } },
      data: { role: dto.role },
    });
  }

  // Listar miembros del hogar
  async getHomeMembers(homeId: number) {
    return this.prisma.userHome.findMany({
      where: { homeId },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });
  }
}
