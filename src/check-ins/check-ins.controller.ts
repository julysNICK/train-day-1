import { Body, Controller, Post } from '@nestjs/common';
import { CheckInsService } from './check-ins.service';
import { CreateCheckInDto } from './dto/create-check-in.dto';

@Controller('check-ins')
export class CheckInsController {
  constructor(private readonly checkInsService: CheckInsService) {}

  @Post()
  createCheckIn(@Body() createCheckInDto: CreateCheckInDto) {
    return this.checkInsService.createCheckIn(createCheckInDto);
  }
}
