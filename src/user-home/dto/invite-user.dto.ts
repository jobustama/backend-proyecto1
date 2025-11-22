import { IsEmail, IsNotEmpty, IsNumber } from 'class-validator';

export class InviteUserDto {
  @IsEmail()
  @IsNotEmpty({ message: 'El correo es obligatorio.' })
  email: string;

  @IsNumber()
  @IsNotEmpty({ message: 'El ID del hogar es obligatorio.' })
  homeId: number;
}
