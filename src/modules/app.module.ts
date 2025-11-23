import { Module} from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { OffersModule } from "./offers/offers.module";
import { PrismaService } from "./prisma.service";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), OffersModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService]
})
export class AppModule {}
