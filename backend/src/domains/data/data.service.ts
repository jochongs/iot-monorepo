import { Injectable } from '@nestjs/common';
import { PgProvider } from 'src/common/modules/pg/pg.provider';
import { MeasuredDataDto } from './dto/measured-data.dto';

@Injectable()
export class DataService {
  private motion_flag: boolean = false;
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

  public updateMotionFlag(data: MeasuredDataDto) {
    this.motion_flag = Boolean(data.value);
  }

  public selectMotionFlag() {
    return this.motion_flag;
  }

  public async selectData() {
    const [
      { rows: temperatureList },
      { rows: co2List },
      { rows: humidityList },
    ] = await Promise.all([
      this.pgProvider.query(
        `SELECT * FROM temperature ORDER BY created_at DESC LIMIT 15`,
      ),
      this.pgProvider.query(
        `SELECT * FROM co2 ORDER BY created_at DESC LIMIT 15`,
      ),
      this.pgProvider.query(
        `SELECT * FROM humidity ORDER BY created_at DESC LIMIT 15`,
      ),
    ]);

    return {
      temperatureList,
      co2List,
      humidityList,
    };
  }
}
