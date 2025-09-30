import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

    constructor(){
        super()
    }

  async onModuleInit() {
    await this.$connect(); // connect when module starts
    console.log('Prisma connected ✅');
  }

  async onModuleDestroy() {
    await this.$disconnect(); // clean disconnect on shutdown
    console.log('Prisma disconnected ✅');
  }
}
