import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //*HABILITACIÓN DE GLOBAL PREFIX PARA LAS API
  app.setGlobalPrefix('api/v1');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  
  //*CONFIGURACIONES DE SWAGGER PARA LA DOCUMENTACIÓN API
  const config = new DocumentBuilder()
    .setTitle('Roles HANSACRM')
    .setDescription('Roles del usuario para accesos a los modulos del CRM 4.0')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/v1', app, document);

  await app.listen(process.env.PORT_NS02);
  Logger.log(`App running on port: ${process.env.PORT_NS02}`);
}
bootstrap();
