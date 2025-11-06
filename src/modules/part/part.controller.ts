import { Body, Controller, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PartService } from './part.service';
import { CreatePartDto } from './dto/part.dto';
import { createMoney } from '../../common/models/money';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('STAFF', 'ADMIN')
@Controller('parts')
export class PartController {
  constructor(private readonly service: PartService) {}

  @Post()
  public async create(
    @Body() dto: CreatePartDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      name: string;
      partNumber: string;
      unitPrice: { amountMinor: number; currency: string };
    };
  }> {
    const money = createMoney(dto.unitPrice.amountMinor, dto.unitPrice.currency);
    const part = await this.service.create({
      name: dto.name,
      partNumber: dto.partNumber,
      unitPriceMinor: money.amountMinor,
    });
    return {
      status: HttpStatus.CREATED,
      message: 'Tạo phụ tùng thành công',
      data: {
        id: part.partId,
        name: part.name,
        partNumber: part.partNumber,
        unitPrice: { amountMinor: part.unitPriceMinor, currency: 'VND' },
      },
    } as any;
  }
}

