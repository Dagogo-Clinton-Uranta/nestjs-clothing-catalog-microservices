import { Module } from "@nestjs/common";
import { UsersModule } from "../users/user.module";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { APP_GUARD } from "@nestjs/core";


@Module({
    imports:[UsersModule],
    providers:[AuthService,
        {
            provide:APP_GUARD, //global guard provision -- this is like a reserved keyword
            useClass:JwtAuthGuard //the guard to provide globally, the name is above
        }
    ],
    exports:[AuthService]
})
export class AuthModule {

}