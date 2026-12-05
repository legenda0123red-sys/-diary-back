import { AppDataSource } from './src/database/data-source';

async function bootstrap() {
  try {
    await AppDataSource.initialize();

    console.log('Database connected successfully!');
  } catch (error) {
    console.error('Database connection failed:', error);
  }
}

bootstrap();
