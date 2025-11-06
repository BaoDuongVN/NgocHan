import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Payment E2E', () => {
  let app: INestApplication;
  let accessToken: string;
  let serviceOrderId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Payment Flow (Customer → Payment)', () => {
    it('should create payment for service order', () => {
      return request(app.getHttpServer())
        .post('/payments')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          serviceId: serviceOrderId,
          method: 'CASH',
          amount: {
            amountMinor: 100000,
            currency: 'VND',
          },
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.status).toBe(201);
          expect(res.body.data.id).toBeDefined();
          expect(res.body.data.status).toBe('PENDING');
        });
    });

    it('should mark payment as paid', () => {
      return request(app.getHttpServer())
        .patch('/payments/:id/mark-paid')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data.status).toBe('PAID');
          expect(res.body.data.paidAt).toBeDefined();
        });
    });

    it('should get payments by service order', () => {
      return request(app.getHttpServer())
        .get(`/payments/by-service/${serviceOrderId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeInstanceOf(Array);
        });
    });
  });
});

