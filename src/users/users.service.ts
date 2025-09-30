import { Injectable } from '@nestjs/common';
import { CreateUserDto, GetByEmailDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class UsersService {

  
constructor(private prisma: PrismaService){}

      public async Create(userData: CreateUserDto){
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        console.log("Hashed password: ",hashedPassword);
        
        const newUser = await this.prisma.user.create({
          data: {
            name : userData.name,
            email: userData.email,
            password: hashedPassword,
            role: userData.role || "USER"
          }
        })
        console.log("New User", newUser);
        

        return newUser;
      }

      public async GetByEmail(userData: GetByEmailDto){
        return this.prisma.user.findUnique({
          where : {
            email : userData.email
          }
        })
      }

      public async GetAll () {
        return this.prisma.user.findMany();
      }
}
