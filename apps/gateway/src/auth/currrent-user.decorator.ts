import { ExecutionContext, createParamDecorator } from "@nestjs/common";
import { UserContext } from "./auth.types";

export const currentUser = createParamDecorator(
    (_:unknown, ctx: ExecutionContext)=>{
        //okay so here we are just extracting the user from the req body, after switching execution context, to http
     const req = ctx.switchToHttp().getRequest() as any //it should be quest, plus a property called user, which has a type of userContext

     return req.user as UserContext | undefined //make it the shape of userContext, or we are expecting it to be that shape
    }
)