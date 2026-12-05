import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Student } from '../students/student.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  entities: [Student],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
  logging: true,
});