import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({whitelist :true,     // elimina propiedades desconocidas 
    forbidNonWhitelisted :true, //Lanza errores si hay propiedades extra
    transform :true, //transforma lso tipos de datos automaticamente
  }));
  await app.listen(3000);

}
bootstrap();
