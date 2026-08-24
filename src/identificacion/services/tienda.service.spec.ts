import { Test, TestingModule } from '@nestjs/testing';
import { TiendaRepository } from '../repositories';
import { TiendaService } from './tienda.service';

describe('TiendaService', () => {
  let service: TiendaService;

  const tiendaRepositoryMock = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    findByCodigoInterno: jest.fn(),
    findByRut: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TiendaService,
        {
          provide: TiendaRepository,
          useValue: tiendaRepositoryMock,
        },
      ],
    }).compile();

    service = module.get<TiendaService>(TiendaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
