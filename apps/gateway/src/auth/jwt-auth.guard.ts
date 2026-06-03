import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthService } from "./auth.service";
import { UsersService } from "../users/users.service";
import { Observable } from "rxjs";
import { IS_PUBLIC_KEY } from "./public.decorator";
import { REQUIRED_ROLE_KEY } from "./admin.decorator";


@Injectable()
export class JwtAuthGuard implements CanActivate {


    constructor(
  private readonly reflector: Reflector, //reflectors are for reading metadata from decorators

  private readonly authService: AuthService,

  private readonly usersService: UsersService
    ){

    }
    
    async canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
       
        
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY,
            [context.getHandler(),context.getClass()]
        )

        if(isPublic){
            return true
        }

        const req  = context.switchToHttp().getRequest() as any;
        const authorization = req.headers['authorization'];

        if(!authorization|| typeof authorization !== 'string'){
            throw new UnauthorizedException('Missing authorization header')
        }

        const token = authorization.startsWith('Bearer ')? //dont forget the space after bearer
        authorization.slice('Bearer '.length).trim() : ''

        if(!token){ //we did this if condition to check if the token actually starts with bearer
            throw new UnauthorizedException('Missing token') 
        }

        //time for us to verify the token using one of our methods from the auth service - verify and build
        //we verify after confirming there is a token(above), that is , inside this canActivate method
               

        const identifyAuthUser =  await this.authService.verifyAndBuildContext(token)

        const dbUser = await this.usersService.upsertAuthUser({
            clerkUserId:identifyAuthUser.clerkUserId,
            email:identifyAuthUser.email,
            name: identifyAuthUser.name
        })

        const user = {
            ...identifyAuthUser,
            role:dbUser.role
        }

        //attach user so controllers can read it via @currentUser
        req.user = user


        const requiredRole = this.reflector.getAllAndOverride<string>(REQUIRED_ROLE_KEY,[context.getHandler(),context.getClass()])

      if(requiredRole === 'admin' && user.role !== 'admin'){ // means we shouldnt give access here , as we require an admin but arent getting one
        throw new ForbiddenException('Admin access required.')
      } 


    }

}