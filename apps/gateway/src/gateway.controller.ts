import { Controller, Get, Inject } from '@nestjs/common';
import { GatewayService } from './gateway.service';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class GatewayController {
  constructor(
    @Inject('CATALOG_CLIENT') private readonly catalogClient: ClientProxy,
    @Inject('MEDIA_CLIENT') private readonly mediaClient: ClientProxy,
    @Inject('SEARCH_CLIENT') private readonly searchClient: ClientProxy


){
  //because we are using a microservice we need to inject what we declared in our imports, in the constructor

  }

  @Get('health')
  async health(){

    const ping = async (serviceName: string, client:ClientProxy)=> { //ping here, s just a reusable helper,so we can ping our clients, which have a type of client proxy
      try {
            const result = await firstValueFrom( 
              //nest js microservices use observables, so whe have to use firstValueFrom, 
              //to convert the observable client.send would have returned us, into a promise or promise compatible value
            
            client.send('service.ping',{from: 'gateway'})  
            )


            return {
              ok:true,
              service: serviceName
            }
            
      }
      catch(err){
            return {
              ok:false,
              service: serviceName,
              error:err?.message??"unkown error "
            }
      }
    }


const [catalog,media,search] = await Promise.all([ 
   ping('catalog',this.catalogClient),
   ping('media',this.mediaClient),
   ping('search',this.searchClient)

  ])

  const ok = [catalog,media,search].every((s)=>s.ok)


  return {
   ok,
   gateway: {
    service:'gateway',
    now: new Date().toISOString()
   },
   services:{
    catalog,
    media,
    search,
   }
  }


  }
}
