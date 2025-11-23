import { Module } from "@nestjs/common";
import { UoffersController } from "./offers.controller";
import { UoffersService } from "./offers.service";
import { PrismaService } from "../prisma.service";

@Module({
  controllers: [UoffersController],
  providers: [UoffersService, PrismaService],
  exports: [UoffersService]
})
export class UoffersModule {}
