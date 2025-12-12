import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import {
  ClientProxy,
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
    private readonly dataService: DataService,
    @Inject('MQTT_CLIENT') private readonly mqttClient: ClientProxy,
  ) {}

  // @MessagePattern('#')
  // async method1(@Payload() data: MeasuredDataDto, @Ctx() context: MqttContext) {
  //   const topic = context.getTopic();
  //   console.log(data);
  //   console.log(topic);
  // }

  @MessagePattern('temp')
  async temperature(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertTemperature(data);
  }

  @MessagePattern('motion_detec')
  motionDetec(@Payload() data: MeasuredDataDto) {
    this.dataService.updateMotionFlag(data);
  }

  @MessagePattern('humi')
  async humidity(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertHumanity(data);
  }

  @MessagePattern('co2')
  async cd2(@Payload() data: MeasuredDataDto) {
    await this.dataService.insertCo2(data);
  }

  @Get('/data')
  async getDataAll() {
    return await this.dataService.selectData();
  }

  @Get('/motion-flag')
  async getMotionFlag() {
    return this.dataService.selectMotionFlag();
  }

  @Post('/fan')
  async publishFan(@Query('fan') fan: any) {
    console.log(fan);
    this.mqttClient.emit('cmd', fan);
  }
}
