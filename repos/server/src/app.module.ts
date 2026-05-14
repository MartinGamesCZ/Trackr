import { Module } from '@nestjs/common';
import { ProtectedModule } from './routes/protected.module';

@Module({
  imports: [ProtectedModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
