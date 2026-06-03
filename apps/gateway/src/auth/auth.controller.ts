import { Get, Injectable } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { currentUser } from "./currrent-user.decorator";
import type { UserContext } from "./auth.types";


@Injectable()
export class AuthController {
    constructor(private readonly authService: AuthService){
        
    }



    @Get('me')
    me(@currentUser() user: UserContext){
        return {user} //in the req.user in currentUser decorator, the req.user is already types with UserContext, so no need to worry where that is coming from
    }
}