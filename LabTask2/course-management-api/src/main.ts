import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';



async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe(
    {
      whitelist: true, // remove properties that do not have in dtos
      forbidNonWhitelisted: true, // throw error if properties that do not have in dtos
      transform: true,
    }
  ));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
