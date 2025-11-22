import { Controller, Post, Patch, Get, Delete, Param, Body, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { UserHomeService } from './user-home.service';
import { InviteUserDto } from './dto/invite-user.dto';
import { RespondInviteDto } from './dto/respond-invite.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';

@UseGuards(JwtAuthGuard)
@Controller('homes/:homeId/members')
export class UserHomeController {
  constructor(private readonly userHomeService: UserHomeService) {}

  @Post('invite')
  invite(@Param('homeId') homeId: string, @Body() dto: InviteUserDto, @Request() req) {
    return this.userHomeService.inviteUser({ ...dto, homeId: +homeId }, req.user.id);
  }

  @Patch('respond')
  respondInvite(@Param('homeId') homeId: string, @Body() dto: RespondInviteDto, @Request() req) {
    return this.userHomeService.respondInvite(+homeId, req.user.id, dto);
  }

  @Get()
  getMembers(@Param('homeId') homeId: string, @Request() req) {
    return this.userHomeService.getMembers(+homeId, req.user.id);
  }

  @Patch(':memberId/role')
  updateRole(
    @Param('homeId') homeId: string,
    @Param('memberId') memberId: string,
    @Body() dto: UpdateMemberRoleDto,
    @Request() req,
  ) {
    return this.userHomeService.updateRole(+homeId, +memberId, req.user.id, dto);
  }

  @Delete(':memberId')
  remove(@Param('homeId') homeId: string, @Param('memberId') memberId: string, @Request() req) {
    return this.userHomeService.removeMember(+homeId, +memberId, req.user.id);
  }
}
