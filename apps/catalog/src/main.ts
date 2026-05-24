import { NestFactory } from '@nestjs/core';
import { CatalogModule } from './catalog.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap(){

  process.title = 'catalog';
  
  const logger = new Logger('CatalogBootstrap')
  const port = Number(process.env.CATALOG_TCP_PORT ?? 4011) //.env file is in the root level

  const rmq = process.env.RABBITMQ_URL?? "amqp://localhost:5672"

  const queue =  process.env.CATALOG_QUEUE?? "catalog_queue"

  //create a microservices instance

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    CatalogModule,{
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


  logger.log(`Catalog RMQ (TCP) listening on queue ${queue} on port ${rmq}`)


}


bootstrap();
