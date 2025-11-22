import { IsEnum } from 'class-validator';
import { InviteStatus } from '@prisma/client';

export class RespondInviteDto {
  @IsEnum(InviteStatus, { message: 'El estado debe ser PENDING, ACCEPTED o REJECTED.' })
  status: InviteStatus;
}
