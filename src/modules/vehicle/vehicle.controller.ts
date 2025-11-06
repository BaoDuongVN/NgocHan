import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/vehicle.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('CUSTOMER')
@Controller('vehicles')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  public async create(
    @Req() req: any,
    @Body() dto: CreateVehicleDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      vin: string;
      model: string;
      brand: string;
      year: number;
      customer: { id: string; userId: string; address: string | null };
    };
  }> {
    const result = await this.vehicleService.createForUser(req.user.sub, dto);
    const v = result.vehicle;
    const c = result.customer;
    return {
      status: HttpStatus.CREATED,
      message: 'Đăng ký xe thành công',
      data: {
        id: v.vehicleId,
        vin: v.vin,
        model: v.model,
        brand: v.brand,
        year: v.year,
        customer: {
          id: c.customerId,
          userId: c.userId,
          address: (c as any).address ?? null,
        },
      },
    } as any;
  }

  @Get('my')
  public async my(@Req() req: any): Promise<any[]> {
    const list = await this.vehicleService.findMyVehicles(req.user.sub);
    return list.map((v) => ({
      id: v.vehicleId,
      vin: v.vin,
      model: v.model,
      brand: v.brand,
      year: v.year,
    }));
  }
}
