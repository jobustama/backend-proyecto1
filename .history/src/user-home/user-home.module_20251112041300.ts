import { Module } from '@nestjs/common';
import { UserHomeService } from './user-home.service';
import { UserHomeController } from './user-home.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [UserHomeController],
  providers: [UserHomeService, PrismaService],
})
export class UserHomeModule {}
