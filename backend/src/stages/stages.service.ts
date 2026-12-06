
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class StagesService implements OnModuleDestroy {
  private prisma = new PrismaClient();

  // Récupérer tous les stages
  findAll() {
    return this.prisma.stages.findMany();
  }

  // Récupérer un stage par son identifiant
  findOne(id: number) {
    return this.prisma.stages.findUnique({
      where: { id },
    });
  }

  // Fermer la connexion Prisma à l'arrêt
  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
