import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { ExpensesModule } from './expenses/expenses.module';
import { ConfigModule } from '@nestjs/config';
import { config } from 'process';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, CategoriesModule, ExpensesModule, ConfigModule.forRoot({isGlobal :true})],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
