export type Coordinate = {
  lat: number;
  lng: number;
};

export type Demarcation = {
  id: string;
  name: string;
  coordinates: Coordinate[];
  createdAt: Date;
};

export type CreateDemarcationInput = {
  name: string;
  coordinates: Coordinate[];
};

export const demarcationRepository = Symbol('DEMARCATION_REPOSITORY');

export interface DemarcationRepository {
  create(input: CreateDemarcationInput): Promise<Demarcation>;
  findAll(): Promise<Demarcation[]>;
  findById(id: string): Promise<Demarcation | null>;
}
