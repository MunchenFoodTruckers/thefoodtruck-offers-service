import { Body, Controller, Get, Post, Param } from "@nestjs/common";
import { UoffersService } from "./offers.service";

@Controller()
export class UoffersController {
  constructor(private readonly service: UoffersService) {}

  @Get("/api/offers/health")
  health() {
    return { ok: true, service: "offers" };
  }

  @Get("/api/offers")
  findAll() {
    return this.service.findAll();
  }

  @Get("/api/offers/:id")
  findOne(@Param("id") id: string) {
    return this.service.findOne(id);
  }

  @Post("/api/offers")
  create(@Body() dto: any) {
    return this.service.create(dto);
  }
}
