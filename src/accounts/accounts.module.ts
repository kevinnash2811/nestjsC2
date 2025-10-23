import { Module } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { AccountsController } from './accounts.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Account, RolesSchema } from './entities/account.entity';
import { PrometheusModule, makeCounterProvider } from "@willsoto/nestjs-prometheus";
@Module({
  controllers: [AccountsController],
  providers: [
    AccountsService,
    makeCounterProvider({
      name: "metric_name",
      help: "metric_help",
    }),
  ],
  imports: [
    MongooseModule.forFeature([
      {
        name: Account.name,
        schema: RolesSchema,
      },
    ]),
    PrometheusModule.register()
  ]
})
export class AccountsModule {}
 