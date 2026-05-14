import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ProtectedService } from './protected.service';
import { AccessTokenGuard } from 'src/utils/access-token.guard';

@Controller('/protected')
export class ProtectedController {
  constructor(private readonly protectedService: ProtectedService) {}

  @Get('/')
  @UseGuards(AccessTokenGuard)
  getProtected(@Req() req: any) {
    return { auth: req.auth };
  }
}
