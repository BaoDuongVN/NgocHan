import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { PaymentService } from './payment.service';
import { Payment } from '../../db/entities/payment.entity';
import { ServiceOrder } from '../../db/entities/service-order.entity';
import { PaymentStatus } from '../../db/enums/payment-status.enum';

describe('PaymentService', () => {
  let service: PaymentService;
  let paymentModel: any;
  let soModel: any;

  beforeEach(async () => {
    const mockPaymentModel = {
      create: jest.fn(),
      findByPk: jest.fn(),
      findAll: jest.fn(),
    };

    const mockSoModel = {
      findByPk: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentService,
        {
          provide: getModelToken(Payment),
          useValue: mockPaymentModel,
        },
        {
          provide: getModelToken(ServiceOrder),
          useValue: mockSoModel,
        },
      ],
    }).compile();

    service = module.get<PaymentService>(PaymentService);
    paymentModel = module.get(getModelToken(Payment));
    soModel = module.get(getModelToken(ServiceOrder));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a payment with PENDING status', async () => {
      const serviceId = 'service-id';
      const method = 'CASH';
      const amountMinor = 100000;

      soModel.findByPk.mockResolvedValue({
        serviceId,
      });
      paymentModel.create.mockResolvedValue({
        paymentId: 'payment-id',
        serviceId,
        method,
        amountMinor,
        status: PaymentStatus.PENDING,
      });

      const result = await service.create({
        serviceId,
        method,
        amountMinor,
      });

      expect(result.status).toBe(PaymentStatus.PENDING);
      expect(paymentModel.create).toHaveBeenCalled();
    });
  });

  describe('markPaid', () => {
    it('should mark payment as PAID and set paidAt', async () => {
      const paymentId = 'payment-id';
      const mockPayment = {
        paymentId,
        status: PaymentStatus.PENDING,
        paidAt: null,
        save: jest.fn(),
      };

      paymentModel.findByPk.mockResolvedValue(mockPayment);
      mockPayment.save.mockResolvedValue(mockPayment);

      const result = await service.markPaid(paymentId);

      expect(result.status).toBe(PaymentStatus.PAID);
      expect(result.paidAt).toBeInstanceOf(Date);
      expect(mockPayment.save).toHaveBeenCalled();
    });
  });

  describe('markFailed', () => {
    it('should mark payment as FAILED', async () => {
      const paymentId = 'payment-id';
      const mockPayment = {
        paymentId,
        status: PaymentStatus.PENDING,
        save: jest.fn(),
      };

      paymentModel.findByPk.mockResolvedValue(mockPayment);
      mockPayment.save.mockResolvedValue(mockPayment);

      const result = await service.markFailed(paymentId);

      expect(result.status).toBe(PaymentStatus.FAILED);
      expect(mockPayment.save).toHaveBeenCalled();
    });
  });
});

