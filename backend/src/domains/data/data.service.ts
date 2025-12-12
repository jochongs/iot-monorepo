import { Injectable } from '@nestjs/common';
import { PgProvider } from 'src/common/modules/pg/pg.provider';
import { MeasuredDataDto } from './dto/measured-data.dto';

@Injectable()
export class DataService {
  constructor(private readonly pgProvider: PgProvider) {}

  public async insertTemperature(data: MeasuredDataDto) {
    await this.pgProvider.query(
      `INSERT INTO temperature (degree) VALUES ($1)`,
      [data.value],
    );
  }

  public async insertHumanity(data: MeasuredDataDto) {
    await this.pgProvider.query(`INSERT INTO humidity (percent) VALUES ($1)`, [
      data.value,
    ]);
  }

  public async insertCo2(data: MeasuredDataDto) {
    await this.pgProvider.query(`INSERT INTO co2 (ppm) VALUES ($1)`, [
      data.value,
    ]);
  }
}
