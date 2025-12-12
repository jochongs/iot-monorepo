import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  // HTTP 애플리케이션 생성
  const app = await NestFactory.create(AppModule);

  // MQTT 마이크로서비스를 하이브리드로 연결
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.MQTT,
    options: {
      url: 'mqtt://localhost:1883',
    },
  });

  console.log(process.env.CORS_ORIGIN?.split(' '));
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(' '),
    credentials: true,
  });

  // 모든 마이크로서비스 시작
  await app.startAllMicroservices();

  // HTTP 서버 시작
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();
