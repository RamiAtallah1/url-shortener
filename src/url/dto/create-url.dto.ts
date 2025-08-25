import { IsUrl, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUrlDto {
  @ApiProperty({
    description: 'The original long URL to shorten',
    example: 'https://example.com/some/long/path',
  })
  @IsNotEmpty()
  @IsUrl()
  longUrl: string;
}
