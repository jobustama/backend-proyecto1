import {
  Controller,
  Post,
  Body,
  Get,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create_user.dto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  //registro
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.createUser(dto as any);
  }
  // Listar (en este momento sin auth; luego lo proteges con JwtAuthGuard)
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }
}
