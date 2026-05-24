import { NestFactory } from '@nestjs/core';
import { MediaModule } from './media.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap(){

  process.title = 'media';
  
  const logger = new Logger('MediaBootstrap')


  const rmq = process.env.RABBITMQ_URL?? "amqp://localhost:5672"

  const queue =  process.env.MEDIA_QUEUE?? "media_queue"

  //create a microservices instance

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    MediaModule,{
    transport: Transport.RMQ,
    options: {
      urls:[rmq],
      queue,
      queueOptions: {
        durable:false
      }

    }
  }
  )

  app.enableShutdownHooks();
  await app.listen();


  logger.log(`Media RMQ (TCP) listening on queue ${queue} on port ${rmq}`)


}


bootstrap();
