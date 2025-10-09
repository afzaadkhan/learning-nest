import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterUserDto } from './dto/registerUser.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {

    constructor(private userService: UsersService, private jwtService: JwtService, private prismaService: PrismaService) { }


    public Register(registerDto: RegisterUserDto) {
        return this.userService.Create(registerDto)
    }
    public async Login(loginDto: LoginDto) {
        //check user creds to see if it exists in DB
        //check the hashed pass
        //create payload
        //return JWT Token
        const user = await this.userService.GetByEmail({ email: loginDto.email })
        if (!user) {
            throw new UnauthorizedException("Invalid Creds")
        }

        const hashedPassowrdCheck = await bcrypt.compare(loginDto.password, user.password);
        if (!hashedPassowrdCheck) throw new UnauthorizedException("Invalid creds")
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role

        }

        const accessToken = this.jwtService.sign(payload, {
            expiresIn: "15m"
        })
        const refreshToken = this.jwtService.sign(payload, {
            expiresIn: "7d"
        })


        const hashedRefresh = await bcrypt.hash(refreshToken, 10)


        await this.prismaService.user.update({
            where: {
                id: user.id
            },
            data: {
                refreshToken: hashedRefresh
            }
        })

        return {
            access_token: accessToken,
            refresh_token: refreshToken
        }
    }

    public async refresh(token: string, userId: string) {
        try {

            const user = await this.prismaService.user.findUnique({
                where: {
                    id: userId
                }
            })

            if (!user) {
                throw new UnauthorizedException("no refresh token found")
            }

            const isValid = await bcrypt.compare(token, user.refreshToken!);
            if (!isValid) {
                throw new UnauthorizedException('Invalid refresh token');
            }
            const payload = { sub: user.id, email: user.email, role: user.role };
            const newAccessToken = this.jwtService.sign(payload, { expiresIn: '15m' });


            return {
                access_token: newAccessToken
            }

        } catch (error) {
            throw new UnauthorizedException('Invalid refresh token');
        }
    }

    public async Logout (userId: string){
        await this.prismaService.user.update({
            where: {
                id: userId
            },
            data: {
                refreshToken: null
            }
        })
    }


}
