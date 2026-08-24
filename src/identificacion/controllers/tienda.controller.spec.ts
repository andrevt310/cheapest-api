import { Test, TestingModule } from '@nestjs/testing';
import { TiendaService } from '../services/tienda.service';
import { TiendaController } from './tienda.controller';

describe('TiendaController', () => {
  let controller: TiendaController;

  const tiendaServiceMock = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiendaController],
      providers: [
        {
          provide: TiendaService,
          useValue: tiendaServiceMock,
        },
      ],
    }).compile();

    controller = module.get<TiendaController>(TiendaController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
