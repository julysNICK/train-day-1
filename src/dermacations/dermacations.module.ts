import { Module } from '@nestjs/common';
import { DermacationsService } from './dermacations.service';
import { DermacationsController } from './dermacations.controller';
import { GeometryService } from './geometry/geometry.services';
import { demarcationRepository } from './reositories/demarcation.repository';
import { InMemoryDemarcationRepository } from './reositories/in-memory-demarcation.repository';

@Module({
  providers: [
    DermacationsService,
    GeometryService,
    {
      provide: demarcationRepository,
      useClass: InMemoryDemarcationRepository,
    },
  ],
  controllers: [DermacationsController],
})
export class DermacationsModule {}
