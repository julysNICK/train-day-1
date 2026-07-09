import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateDemarcationDto } from './dto/create-demarcation.dto';
import { DermacationsService } from './dermacations.service';

@Controller('dermacations')
export class DermacationsController {
  constructor(private readonly dermacationsService: DermacationsService) {}
  @Post()
  createDemarcation(@Body() createDemarcationDto: CreateDemarcationDto) {
    return this.dermacationsService.createDemarcation(createDemarcationDto);
  }

  @Get(':id')
  getDemarcationById(@Param('id') id: string) {
    return this.dermacationsService.getDemarcationById(id);
  }

  @Get()
  getAllDemarcations() {
    return this.dermacationsService.getAllDemarcations();
  }
}
