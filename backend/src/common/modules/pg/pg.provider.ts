import { Injectable } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PgProvider extends Pool {
  constructor() {
    super({
      host: 'localhost',
      port: 5433,
      database: 'iot',
      user: 'db_admin',
      password: '1234',
    });
  }
}
