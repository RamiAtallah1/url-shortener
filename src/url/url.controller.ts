import { Controller, Post, Body, Get, Param, Redirect } from '@nestjs/common';
import { UrlService } from './url.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('URL Shortener')
@Controller()
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('api/url/shorten')
  @ApiOperation({ summary: 'Shorten a long URL' })
  @ApiResponse({ status: 201, description: 'Returns shortened URL' })
  async shorten(@Body() createUrlDto: CreateUrlDto) {
    return this.urlService.shorten(createUrlDto);
  }

  @Get(':code')
  @Redirect()
  @ApiOperation({
    summary: 'Redirect to long URL',
    description:
      'Note: This endpoint performs a 302 redirect. Test directly in browser rather than through Swagger UI.',
  })
  @ApiResponse({
    status: 302,
    description: 'Redirects to the original long URL',
  })
  async redirect(@Param('code') code: string) {
    const longUrl = await this.urlService.findAndRedirect(code);
    return { url: longUrl };
  }
}
