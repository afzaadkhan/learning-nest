export class CreateUserDto{
    name: string 
    email : string
    password : string
    role?: "INTERN" | "USER" | "MANAGER" | "ADMIN"
}

export class GetByEmailDto {
    email: string
}