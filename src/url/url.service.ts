import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as shortid from 'shortid';
import { Url, UrlDocument } from './url.schema';
import { CreateUrlDto } from './dto/create-url.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UrlService {
  constructor(
    @InjectModel(Url.name) private urlModel: Model<UrlDocument>,
    private configService: ConfigService,
  ) {}

  private isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  async shorten(createUrlDto: CreateUrlDto): Promise<Url> {
    const { longUrl } = createUrlDto;
    const baseUrl = this.configService.get<string>('BASE_URL');

    // check base url
    if (!baseUrl || !this.isValidUrl(baseUrl)) {
      throw new BadRequestException('Invalid Base Url');
    }

    // check long url send
    if (!this.isValidUrl(longUrl)) {
      throw new BadRequestException('Invalid long Url');
    }

    // Check if it already exists
    const existing = await this.urlModel.findOne({ longUrl });
    if (existing) return existing;

    const shortCode = shortid.generate();
    const shortUrl = `${baseUrl}/${shortCode}`;

    const newUrl = new this.urlModel({
      longUrl,
      shortCode,
      shortUrl,
    });

    return newUrl.save();
  }

  async findAndRedirect(code: string): Promise<string> {
    const url = await this.urlModel.findOne({ shortCode: code });
    if (!url) throw new NotFoundException('Short URL not found');
    return url.longUrl;
  }
}
