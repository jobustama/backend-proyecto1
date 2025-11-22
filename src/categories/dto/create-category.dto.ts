import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la categoría es obligatorio.' })
  name: string;

  @IsOptional()
  @IsNumber({}, { message: 'El ID del hogar debe ser un número.' })
  homeId?: number |null; // Si no se envía, se asume que es personal
}
