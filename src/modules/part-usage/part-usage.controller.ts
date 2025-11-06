import { Body, Controller, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PartUsageService } from './part-usage.service';
import { CreatePartUsageDto } from './dto/part-usage.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('TECHNICIAN', 'STAFF', 'ADMIN')
@Controller('part-usages')
export class PartUsageController {
  constructor(private readonly service: PartUsageService) {}

  @Post()
  public async create(
    @Body() dto: CreatePartUsageDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      workId: string;
      partId: string;
      quantityUsed: number;
      remainingQuantity: number;
    };
  }> {
    const result = await this.service.create(dto);
    const pu = result.partUsage;
    const inv = result.inventory;
    return {
      status: HttpStatus.CREATED,
      message: 'Ghi nhận sử dụng phụ tùng thành công',
      data: {
        id: pu.partUsageId,
        workId: pu.workId,
        partId: pu.partId,
        quantityUsed: pu.quantityUsed,
        remainingQuantity: inv.quantity,
      },
    } as any;
  }
}

