
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Autoriser les requêtes provenant du frontend React
  app.enableCors({
    origin: 'http://localhost:5173',
  });

  // Gérer proprement l'arrêt de l'application
  app.enableShutdownHooks();

  // Démarrer le serveur sur le port 3000
  await app.listen(3000);
}

bootstrap();
