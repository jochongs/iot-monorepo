import { Module } from '@nestjs/common';
import { PgModule } from 'src/common/modules/pg/pg.module';
import { DataService } from './data.service';

@Module({
  imports: [PgModule],
  controllers: [],
  providers: [DataService],
  exports: [DataService],
})
export class DataModule {}
