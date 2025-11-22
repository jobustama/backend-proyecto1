import { Controller, Post, Body, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create_user.dto";

@Controller('users')
export class UsersController {}
