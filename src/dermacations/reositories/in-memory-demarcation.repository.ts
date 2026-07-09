import { Injectable } from '@nestjs/common';
import {
  CreateDemarcationInput,
  Demarcation,
  DemarcationRepository,
} from './demarcation.repository';

@Injectable()
export class InMemoryDemarcationRepository implements DemarcationRepository {
  private readonly demarcations: Demarcation[] = [];

  create(input: CreateDemarcationInput): Promise<Demarcation> {
    const demarcation: Demarcation = {
      id: crypto.randomUUID(),
      name: input.name,
      coordinates: input.coordinates,
      createdAt: new Date(),
    };
    this.demarcations.push(demarcation);

    return Promise.resolve(demarcation);
  }
  findAll(): Promise<Demarcation[]> {
    return Promise.resolve(this.demarcations);
  }
  findById(id: string): Promise<Demarcation | null> {
    const demarcation = this.demarcations.find((d) => d.id === id) || null;
    return Promise.resolve(demarcation);
  }
}
