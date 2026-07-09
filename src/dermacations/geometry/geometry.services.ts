import { Injectable } from '@nestjs/common';

@Injectable()
export class GeometryService {
  overlap(
    coordinates1: { lat: number; lng: number }[],
    coordinates2: { lat: number; lng: number }[],
  ): boolean {
    return false;
  }
}
