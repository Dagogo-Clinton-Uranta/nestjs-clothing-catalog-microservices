import { NestFactory } from '@nestjs/core';
import { SearchModule } from './search.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap(){

  process.title = 'search';
  
  const logger = new Logger('SearchBootstrap')


  const rmq = process.env.RABBITMQ_URL?? "amqp://localhost:5672"

  const queue =  process.env.SEARCH_QUEUE?? "search_queue"

  //create a microservices instance

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    SearchModule,{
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


  logger.log(`Search RMQ (TCP) listening on queue ${queue} on port ${rmq}`)


}


bootstrap();
