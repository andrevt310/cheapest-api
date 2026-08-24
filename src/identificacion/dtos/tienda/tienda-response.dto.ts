import { EstadoCaptacion } from '../../repositories/entities/tienda.entity';

export class TiendaResponseDto {
  id!: string;
  codigoInterno!: string;
  nombreComercial!: string;
  responsable!: string;
  rut!: string;
  direccion!: string;
  ciudad!: string;
  pais!: string;
  telefono!: string;
  estadoCaptacion!: EstadoCaptacion;
  createdAt!: Date;
  updatedAt!: Date;
}
