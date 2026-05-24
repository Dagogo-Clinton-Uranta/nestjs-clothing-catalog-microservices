import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  

  

  process.title = 'gateway'

  const logger =  new Logger('GatewayBootstrap')

  const app = await NestFactory.create(GatewayModule);
  app.enableShutdownHooks() //shutdown hook is for allowing resources in this module to be cleaned up gracefully, before this module closes down
 
  const port = Number(process.env.GATEWAY_PORT??3000 )

  await app.listen(port);  

   logger.log(`Gateway running at port ${port}`)
}
   
bootstrap();



