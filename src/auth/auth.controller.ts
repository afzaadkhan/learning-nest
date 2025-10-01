import { Controller, Post,Body, Get, Query, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';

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

    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('USER')
    @Get('me')
    getProfile(@Request() req){
        return req.user;
    }
}
