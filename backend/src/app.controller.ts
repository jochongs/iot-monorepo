import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import {
  Ctx,
  MessagePattern,
  MqttContext,
  Payload,
} from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('#') // topic
  method1(@Payload() data: unknown, @Ctx() context: MqttContext) {
    const topic = context.getTopic();

    console.log(data);
    console.log(topic);

    `INSERT `;
  }
}
