import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    UsersModule,
    AuthModule,

    ConfigModule.forRoot({ //this loads our.env file ..this is the standard, ConfigModule is for  environment variables
     isGlobal:true
    }),
    MongooseModule.forRoot(
      process.env.MONGO_URI_USERS as string  //if you dont have config module above, you cant now do process.env
    ),
    ClientsModule.register([
    {
      name:'CATALOG_CLIENT',
      transport:Transport.RMQ,
      options:{
      urls:[
       process.env.RABBITMQ_URL?? "amqp://localhost:5672"
      ],
   queue: process.env.CATALOG_QUEUE?? "catalog_queue",
   queueOptions:{durable:false}
      }
    },
   
    {
      name:'MEDIA_CLIENT',
      transport:Transport.RMQ,
      options:{
      urls:[
       process.env.RABBITMQ_URL?? "amqp://localhost:5672"
      ],
   queue: process.env.MEDIA_QUEUE?? "media_queue",
   queueOptions:{durable:false}
      }
    },


    {
      name:'SEARCH_CLIENT',
      transport:Transport.RMQ,
      options:{
      urls:[
       process.env.RABBITMQ_URL?? "amqp://localhost:5672"
      ],
   queue: process.env.SEARCH_QUEUE?? "search_queue",
   queueOptions:{durable:false}
      }
    }
    ])
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {}
