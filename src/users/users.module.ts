import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersResolver } from './users.resolver';
import { PrismaService } from 'src/database/prisma.service';
import { PrismaModule } from 'src/database/prisma.modul';

@Module({
  imports:[PrismaModule],
  providers: [UsersService,UsersResolver],
})
export class UsersModule {}
