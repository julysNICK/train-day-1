import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CheckInsModule } from './check-ins/check-ins.module';
import { DermacationsModule } from './dermacations/dermacations.module';

@Module({
  imports: [CheckInsModule, DermacationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
