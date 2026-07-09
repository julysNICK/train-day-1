import { IsNumber, IsUUID, Max, Min } from 'class-validator';

export class CreateCheckInDto {
  constructor(userId: string, durationInMinutes: number) {
    this.userId = userId;
    this.durationInMinutes = durationInMinutes;
  }

  @IsUUID()
  userId: string;

  @IsNumber()
  @Min(0)
  @Max(60)
  durationInMinutes: number;
}
