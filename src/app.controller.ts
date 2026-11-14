import { Controller, Delete, Get, Inject, UseInterceptors,} from '@nestjs/common';
import { CacheInterceptor, CacheTTL,  CACHE_MANAGER,} from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { AppService } from './app.service.js';

@Controller()
export class AppController {

  constructor(
    private readonly appService: AppService,

    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  @CacheTTL(2500)
  @UseInterceptors(CacheInterceptor)
  @Get()
  async getHello() {
    const data = await this.cacheManager.get('test');
    if (data) {
      return data;
    }
    await this.cacheManager.set('test', 'menna', 10000);
    return 'data set';
  }

  @Delete()
  async deleteHello() {
    await this.cacheManager.del('test');
    return 'data deleted';
  }

  
}
