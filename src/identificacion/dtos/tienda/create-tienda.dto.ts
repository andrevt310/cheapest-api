import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { EstadoCaptacion } from '../../repositories/entities/tienda.entity';

export class CreateTiendaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  codigoInterno!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nombreComercial!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  responsable!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  rut!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  direccion!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  ciudad!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  pais!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  telefono!: string;

  @IsOptional()
  @IsEnum(EstadoCaptacion)
  estadoCaptacion?: EstadoCaptacion;
}
