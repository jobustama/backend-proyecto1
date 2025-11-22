import { IsEmail, IsInt, IsOptional } from 'class-validator';



export class InviteUserDto {
  @IsOptional()
  @IsInt({ message: 'El ID del hogar debe ser un número.' })
  homeId: number;

  @IsEmail({}, { message: 'Debe ingresar un correo válido.' })
  email: string;

}
