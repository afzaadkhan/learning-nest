import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterUserDto } from './dto/registerUser.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(private userService: UsersService, private jwtService: JwtService) {}
    
    
    public Register(registerDto: RegisterUserDto){
        return this.userService.Create(registerDto)
    }
    public async Login(loginDto: LoginDto){
        //check user creds to see if it exists in DB
        //check the hashed pass
        //create payload
        //return JWT Token
        const user = await this.userService.GetByEmail({email: loginDto.email})
        if (!user) {
            throw new UnauthorizedException("Invalid Creds")
        }

        const hashedPassowrdCheck = await bcrypt.compare(loginDto.password, user.password);
        if (!hashedPassowrdCheck) throw new UnauthorizedException("Invalid creds")
        const payload = {
            sub: user.id ,
            email: user.email,
            role: user.role

        }
        return {
            access_token : this.jwtService.sign(payload)
        }
    }
}
