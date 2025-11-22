import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { ExpensesModule } from './expenses/expenses.module';
import { UserHomeModule } from './user-home/user-home.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // 🔥 hace que las variables .env estén disponibles en todos los módulos
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    CategoriesModule,
    ExpensesModule,
    UserHomeModule
    
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
console.log('JWT_SECRET:', process.env.JWT_SECRET);

