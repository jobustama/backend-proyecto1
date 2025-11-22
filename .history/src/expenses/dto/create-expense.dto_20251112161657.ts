import { IsString, IsNotEmpty, IsNumber, IsOptional, IsDateString, Min, IsBoolean } from 'class-validator';

export class CreateExpenseDto {
  @IsString()
  @IsNotEmpty({ message: 'El título es obligatorio.' })
  title: string;

  @IsNumber()
  @Min(0, { message: 'El monto no puede ser negativo.' })
  amount: number;

  @IsOptional()
@IsDateString({}, { message: 'La fecha debe tener un formato válido (ISO8601).' })
  date?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @IsNotEmpty({ message: 'Debe indicar una categoría válida.' })
  categoryId: number;

  @IsOptional()
  @IsNumber()
  homeId?: number; // 👈 si pertenece a un hogar

  @IsOptional()
  @IsBoolean()
  isShared?: boolean; // 👈 gastos compartidos
}
