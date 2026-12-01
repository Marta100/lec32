import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import {ConfigModule,} from "@nestjs/config";
import {MongooseModule,} from "@nestjs/mongoose";
import { AuthModule } from './auth/auth.module';
import { LoggerModule } from 'nestjs-pino';
import { PostsModule } from './posts/posts.module';

@Module({
  imports: [ConfigModule.forRoot({isGlobal: true }), LoggerModule.forRoot(), MongooseModule.forRoot(process.env.MONGO_URI!), UsersModule, AuthModule, PostsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
