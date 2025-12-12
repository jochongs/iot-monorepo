import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import {
  Ctx,
  MessagePattern,
  MqttContext,
  Payload,
} from '@nestjs/microservices';
import { DataService } from './domains/data/data.service';
import { MeasuredDataDto } from './domains/data/dto/measured-data.dto';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly dataService: DataService,
  ) {}

  @MessagePattern('#')
  async method1(@Payload() data: MeasuredDataDto, @Ctx() context: MqttContext) {
    const topic = context.getTopic();
    console.log(data);
    console.log(topic);
  }

  @MessagePattern('temp')
  async temperature(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertTemperature(data);
  }

  @MessagePattern('humi')
  async humidity(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertHumanity(data);
  }

  @MessagePattern('co2')
  async cd2(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertCo2(data);
  }
}
