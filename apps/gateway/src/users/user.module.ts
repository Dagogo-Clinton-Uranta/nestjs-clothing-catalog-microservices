import { User } from "@clerk/backend";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserSchema } from "./user.schema";
import { UsersService } from "./users.service";


@Module({
    imports: [
        //registers the user model for dependency injection   
        MongooseModule.forFeature([{
            name: User.name, 
            schema: UserSchema,
              
        }])
    ],
    providers: [
        UsersService
    ],
    exports: [UsersService]

})
//wow, the imports, providers and exports have always been in the decorators
export class UsersModule{

}