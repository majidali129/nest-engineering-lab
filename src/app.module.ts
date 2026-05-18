import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './access-control-lab/auth/auth.module';
import { UsersModule } from './access-control-lab/users/users.module';
import { RolesModule } from './access-control-lab/roles/roles.module';
import { AuditModule } from './access-control-lab/audit/audit.module';
import { ReqResTransformationModule } from './access-control-lab/req-res-transformation/req-res-transformation.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    RolesModule,
    AuditModule,
    ReqResTransformationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
