import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, GetByEmailDto } from './dto/user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}

    @Post("create")
    Create(@Body() userData: CreateUserDto){
        return this.userService.Create(userData)
    }

    @Get("get-all")
    GetAll(){
        return this.userService.GetAll()
    }

    @Get("get-by-email")
    GetByEmail(@Query("email") email: string){
        return this.userService.GetByEmail({email: email})
    }


}
