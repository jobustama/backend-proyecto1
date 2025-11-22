import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateHomeDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del hogar es obligatorio.' })
  name: string;

  @IsString()
  @IsOptional()
  alias?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
