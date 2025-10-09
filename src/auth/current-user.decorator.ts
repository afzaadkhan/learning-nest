import { createParamDecorator , ExecutionContext } from "@nestjs/common";
import { User } from "@prisma/client";
import {Socket } from "socket.io"


//createParamDecorator is used to create parameter decorator like for example @Body() decorator
//Execution context defines the request lifecycle(gives data about the controller or whatver is going on)

export const CurrentUser = createParamDecorator(
    (data: keyof User | undefined , context: ExecutionContext): User | User[keyof User] => {
        // this works like req in Express to fetch the user from jwt.
        const request = context.switchToHttp().getRequest();
        const user = request.user as User
    return data ? user?.[data] : user;    
}
)

