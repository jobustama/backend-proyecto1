import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder } from '@nestjs/swagger/dist/document-builder';
import { SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina propiedades desconocidas
      forbidNonWhitelisted: true, //Lanza errores si hay propiedades extra
      transform: true, //transforma lso tipos de datos automaticamente
    }),
  );
  const config = new DocumentBuilder()
    .setTitle('API Tienda Virtual')
    .setDescription('Documentación de las rutas del backend NestJS')
    .setVersion('1.0')
    .addBearerAuth() // 🔐 Para probar rutas protegidas con JWT
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
}
bootstrap();
