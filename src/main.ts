import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      //?? Evitar que personas me manden más información de la que espero
      //?? No es necesario porque graphql lo hace por nosotros
      //?? Lo quito para poder enviar dos args sin problemas
      // forbidNonWhitelisted: true,
    }),
  );

  const PORT = process.env.PORT ?? 3000;
  await app.listen(PORT);
  console.log(`App running on port ${PORT}`);
}
bootstrap();
