import { IsEnum } from 'class-validator';
import { InviteStatus } from '@prisma/client';

export class UpdateInviteStatusDto {
  @IsEnum(InviteStatus, { message: 'El estado debe ser PENDING, ACCEPTED o REJECTED.' })
  status: InviteStatus;
}
