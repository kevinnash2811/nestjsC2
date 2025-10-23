import { ConfigModule, ConfigService  } from '@nestjs/config';
import { EnvConfiguration }             from './config/nacos.config';
import { Module }                       from '@nestjs/common';
import { MongooseModule }               from '@nestjs/mongoose';
import { AccountsModule }               from './accounts/accounts.module';
import { ContactsModule }               from './contacts/contacts.module';
import { LeadsModule }                  from './leads/leads.module';
import { hanoLeadsModule }              from './hano_lead/hanoleads.module';
import { HanqReservasModule }           from './hanq_reservas/hanqReservas.module';
import { HaneEntregasModule }           from './hane_entregas/haneEntregas.module';
import { OpportunitiesModule }          from './opportunities/opportunities.module';
import { AosQuotesModule }              from './aos_quotes/aosQuotes.module';
import { CallsModule }                  from './calls/calls.module';
import { MeetingsModule }               from './meeting/meetings.module';
import { TasksModule }                  from './tasks/tasks.module';
import { UsersModule }                  from './users/users.module';

@Module({
  imports: [ 
    
    ConfigModule.forRoot({
      envFilePath:
        process.env.NODE_ENV === 'development'
          ? '.env.development'
          : '.env.production',
      //load: [async () => EnvConfiguration()],
    }), 
    //MongooseModule.forRoot(`${process.env.URL_MONGO}`),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        await EnvConfiguration();
        //const url = configService.get<string>('URL_MONGO');
        const host = configService.get<string>('MONGO_HOST');
        const port = configService.get<number>('MONGO_PORT');
        const user = configService.get<string>('MONGO_USER');
        const password = configService.get<string>('MONGO_PASSWORD');
        const database = configService.get<string>('MONGO_DATABASE_NS02');
        const url = `mongodb://${user}:${password}@${host}:${port}/${database}`;
        
        return {
          uri: url,
          useNewUrlParser: true,
          useUnifiedTopology: true,
        };
      },
      inject: [ConfigService],
    }),
    AccountsModule,
    UsersModule,
    ContactsModule,
    LeadsModule,
    hanoLeadsModule,
    HanqReservasModule,
    HaneEntregasModule, 
    OpportunitiesModule,
    AosQuotesModule,
    CallsModule,
    MeetingsModule,
    TasksModule

  ]
})
export class AppModule {}
// export class AppModule implements OnModuleInit {

//   async onModuleInit() {
//     MongooseModule.forRoot(process.env.URL_MONGO);
//     // Importar los otros módulos que dependan de MongooseModule
//     // ...
//   }
// }
