import { IsEnum } from 'class-validator';
import { HomeRole } from '@prisma/client';

export class UpdateMemberRoleDto {
  @IsEnum(HomeRole, { message: 'El rol debe ser OWNER, MEMBER o GUEST.' })
  role: HomeRole;
}


