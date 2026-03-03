import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.modul';

@Module({
  imports: [
    ConfigModule.forRoot({ 
      isGlobal: true 
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver:ApolloDriver,
      autoSchemaFile:true,
      graphiql:true
    }) ,
    UsersModule,
    PrismaModule],

})
export class AppModule {}
