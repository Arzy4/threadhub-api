import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // GLOBAL API PREFIX
  app.setGlobalPrefix('api');

  // GLOBAL VALIDATION PIPE
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('ThreadHub API')
    .setDescription(
      'RESTful API for a simple Q&A forum application with user authentication, thread management, and ownership authorization.',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  // SWAGGER DOCUMENT
  const document = SwaggerModule.createDocument(app, swaggerConfig);

  // SWAGGER UI
  SwaggerModule.setup('api/docs', app, document);

  // APPLICATION PORT
  const port = Number(configService.getOrThrow<string>('PORT'));

  await app.listen(port);
}

await bootstrap();
