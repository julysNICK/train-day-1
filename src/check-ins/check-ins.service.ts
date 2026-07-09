import { Injectable } from '@nestjs/common';
import { CreateCheckInDto } from './dto/create-check-in.dto';

type CheckIn = {
  id: string;
  userId: string;
  durationInMinutes: number;
  createdAt: Date;
};

@Injectable()
export class CheckInsService {
  private readonly checkIns: CheckIn[] = [];

  createCheckIn(dto: CreateCheckInDto): CheckIn {
    const alreadyCheckedInToday = this.checkIns.some((checkIn) => {
      return (
        checkIn.userId === dto.userId &&
        this.isSameDay(checkIn.createdAt, new Date())
      );
    });

    if (alreadyCheckedInToday) {
      throw new Error('User has already checked in today');
    }

    const checkIn: CheckIn = {
      id: crypto.randomUUID(),
      userId: dto.userId,
      durationInMinutes: dto.durationInMinutes,
      createdAt: new Date(),
    };

    this.checkIns.push(checkIn);
    return checkIn;
  }

  private isSameDay(left: Date, right: Date): boolean {
    return (
      left.getFullYear() === right.getFullYear() &&
      left.getMonth() === right.getMonth() &&
      left.getDate() === right.getDate()
    );
  }
}
