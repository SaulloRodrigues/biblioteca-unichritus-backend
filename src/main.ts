import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { apiReference } from '@scalar/nestjs-api-reference';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // await seedSuperUser(app);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }));

  app.enableCors();
  app.setGlobalPrefix("api/v1");
  const config = new DocumentBuilder()
    .setTitle("Unichristus Biblioteca API")
    .addBearerAuth()
    .setVersion("1.0")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('openapi', app, document, {
    ui: process.env.APP_ENABLE_DOCS === 'true',
    jsonDocumentUrl: '/openapi-json',
  });

  app.use(
    '/docs',
    apiReference({
      url: '/openapi-json',
      theme: 'none',
      hideDarkModeToggle: true,
      showDeveloperTools: 'never',
    }),
  );

  const port = Number(process.env.APP_PORT) || 3000;

  await app.listen(port, '0.0.0.0');

}
bootstrap();