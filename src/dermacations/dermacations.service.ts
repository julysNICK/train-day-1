import { Inject, Injectable } from '@nestjs/common';
import type {
  CreateDemarcationInput,
  Demarcation,
  DemarcationRepository,
} from './reositories/demarcation.repository';

import { demarcationRepository } from './reositories/demarcation.repository';

import { GeometryService } from './geometry/geometry.services';

@Injectable()
export class DermacationsService {
  constructor(
    @Inject(demarcationRepository)
    private readonly demarcationRepository: DemarcationRepository,
    private readonly geometryService: GeometryService,
  ) {}

  async createDemarcation(dto: CreateDemarcationInput): Promise<Demarcation> {
    const existingDemarcations = await this.demarcationRepository.findAll();
    const hasOverlap = existingDemarcations.some((demarcation) =>
      this.geometryService.overlap(demarcation.coordinates, dto.coordinates),
    );
    if (hasOverlap) {
      throw new Error('Demarcation overlaps with existing ones');
    }
    return this.demarcationRepository.create(dto);
  }

  async getDemarcationById(id: string): Promise<Demarcation | null> {
    return this.demarcationRepository.findById(id);
  }

  async getAllDemarcations(): Promise<Demarcation[]> {
    return this.demarcationRepository.findAll();
  }
}
