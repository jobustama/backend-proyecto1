import { Controller, Post, Body, Patch, Param, Get } from '@nestjs/common';
import { UserHomeService } from './user-home.service';
import { InviteUserDto } from './dto/invite-user.dto';
import { UpdateInviteStatusDto } from './dto/update-invite-status.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';
import { GetUser } from 'src/auth/get-user.decorator';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('User Home')
@Controller('user-home')
export class UserHomeController {
  constructor(private readonly userHomeService: UserHomeService) {}

  @Post('invite')
  inviteUser(@GetUser('id') userId: number, @Body() dto: InviteUserDto) {
    return this.userHomeService.inviteUser(userId, dto);
  }

  @Patch('invite/status')
  updateInviteStatus(@GetUser('id') userId: number, @Body() dto: UpdateInviteStatusDto) {
    return this.userHomeService.updateInviteStatus(userId, dto);
  }

  @Patch(':homeId/role/:memberId')
  updateRole(
    @Param('homeId') homeId: number,
    @Param('memberId') memberId: number,
    @GetUser('id') userId: number,
    @Body() dto: UpdateMemberRoleDto,
  ) {
    return this.userHomeService.updateRole(+homeId, +memberId, userId, dto);
  }

  @Get(':homeId/members')
  getHomeMembers(@Param('homeId') homeId: number) {
    return this.userHomeService.getHomeMembers(+homeId);
  }
}
