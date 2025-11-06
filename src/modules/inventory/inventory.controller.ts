import { Body, Controller, Get, HttpStatus, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto, UpdateInventoryQuantityDto } from './dto/inventory.dto';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('STAFF', 'ADMIN')
@Controller('inventory')
export class InventoryController {
  constructor(private readonly service: InventoryService) {}

  @Post()
  public async create(
    @Body() dto: CreateInventoryDto,
  ): Promise<{
    status: number;
    message: string;
    data: {
      id: string;
      centerId: string;
      partId: string;
      quantity: number;
      minThreshold: number;
    };
  }> {
    const inv = await this.service.create(dto);
    return {
      status: HttpStatus.CREATED,
      message: 'Tạo kho hàng thành công',
      data: {
        id: inv.inventoryId,
        centerId: inv.centerId,
        partId: inv.partId,
        quantity: inv.quantity,
        minThreshold: inv.minThreshold,
      },
    } as any;
  }

  @Patch(':id/quantity')
  public async updateQuantity(
    @Param('id') id: string,
    @Body() dto: UpdateInventoryQuantityDto,
  ): Promise<{
    status: number;
    message: string;
    data: { id: string; quantity: number };
  }> {
    const inv = await this.service.updateQuantity(id, dto.quantity);
    return {
      status: HttpStatus.OK,
      message: 'Cập nhật số lượng kho hàng thành công',
      data: { id: inv.inventoryId, quantity: inv.quantity },
    } as any;
  }

  @Get()
  public async findAll(
    @Query('centerId') centerId?: string,
    @Query('partId') partId?: string,
  ): Promise<{
    status: number;
    message: string;
    data: Array<{
      id: string;
      centerId: string;
      partId: string;
      quantity: number;
      minThreshold: number;
    }>;
  }> {
    let inventories;
    if (centerId && partId) {
      const inv = await this.service.findByPartAndCenter(partId, centerId);
      inventories = inv ? [inv] : [];
    } else {
      inventories = await this.service.findAll();
    }
    return {
      status: HttpStatus.OK,
      message: 'Lấy danh sách kho hàng thành công',
      data: inventories.map((inv) => ({
        id: inv.inventoryId,
        centerId: inv.centerId,
        partId: inv.partId,
        quantity: inv.quantity,
        minThreshold: inv.minThreshold,
      })),
    } as any;
  }
}

