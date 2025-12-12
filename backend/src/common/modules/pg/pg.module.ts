import { Module } from '@nestjs/common';
import { PgProvider } from './pg.provider';

@Module({
  imports: [],
  controllers: [],
  providers: [PgProvider],
  exports: [PgProvider],
})
export class PgModule {}
