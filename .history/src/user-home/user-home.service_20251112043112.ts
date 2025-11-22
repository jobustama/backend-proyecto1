import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { InviteUserDto } from './dto/invite-user.dto';
import { RespondInviteDto } from './dto/respond-invite.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';

@Injectable()
export class UserHomeService {
  constructor(private prisma: PrismaService) {}

  // Invitar usuario a un hogar
  async inviteUser(dto: InviteUserDto, inviterId: number) {
    const inviter = await this.prisma.userHome.findFirst({
      where: { homeId: dto.homeId, userId: inviterId, role: 'OWNER' },
    });
    if (!inviter)
      throw new ForbiddenException('Solo el propietario puede invitar a otros usuarios.');

    const invitedUser = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!invitedUser) throw new NotFoundException('Usuario no encontrado.');

    const existingInvite = await this.prisma.userHome.findFirst({
      where: { homeId: dto.homeId, userId: invitedUser.id },
    });
    if (existingInvite) throw new ConflictException('El usuario ya está invitado o pertenece al hogar.');

    return this.prisma.userHome.create({
      data: {
        userId: invitedUser.id,
        homeId: dto.homeId,
        role: 'MEMBER',
        status: 'PENDING',
      },
    });
  }

  // Aceptar o rechazar invitación
  async respondInvite(homeId: number, userId: number, dto: RespondInviteDto) {
    const invite = await this.prisma.userHome.findFirst({
      where: { homeId, userId },
    });
    if (!invite) throw new NotFoundException('Invitación no encontrada.');

    return this.prisma.userHome.update({
      where: { id: invite.id },
      data: { status: dto.status },
    });
  }

  // Listar miembros del hogar
  async getMembers(homeId: number, userId: number) {
    const access = await this.prisma.userHome.findFirst({
      where: { homeId, userId, status: 'ACCEPTED' },
    });
    if (!access)
      throw new ForbiddenException('No tienes acceso para ver los miembros de este hogar.');

    return this.prisma.userHome.findMany({
      where: { homeId },
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  // Cambiar rol (solo OWNER)
  async updateRole(homeId: number, memberId: number, userId: number, dto: UpdateMemberRoleDto) {
    const owner = await this.prisma.userHome.findFirst({
      where: { homeId, userId, role: 'OWNER' },
    });
    if (!owner) throw new ForbiddenException('Solo el propietario puede cambiar roles.');

    return this.prisma.userHome.update({
      where: { homeId_userId: { homeId, userId: memberId } },
      data: { role: dto.role },
    });
  }

  // Eliminar miembro del hogar
  async removeMember(homeId: number, memberId: number, userId: number) {
    const owner = await this.prisma.userHome.findFirst({
      where: { homeId, userId, role: 'OWNER' },
    });
    if (!owner) throw new ForbiddenException('Solo el propietario puede eliminar miembros.');

    await this.prisma.userHome.delete({
      where: { homeId_userId: { homeId, userId: memberId } },
    });

    return { message: 'Miembro eliminado correctamente.' };
  }
}
