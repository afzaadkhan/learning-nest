import { Controller, Post,Body, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor (private readonly authService: AuthService){}

    @Post("register")
    async register(@Body() registerDto: RegisterUserDto){
        return this.authService.Register(registerDto)
    }

    @Post("login")
    async login(@Body() loginDto : LoginDto){
        return this.authService.Login(loginDto)
    }
}
