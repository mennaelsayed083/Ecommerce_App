

import {   CallHandler,   ExecutionContext, Injectable,   NestInterceptor,} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { mergeMap, tap } from 'rxjs/operators';
import { RedisService } from '../services/redis service/redis.service.js';

@Injectable()
export class CustomChacheInterceptor implements NestInterceptor {

    
    constructor( private readonly redisService: RedisService,) { }

    async intercept(  context: ExecutionContext,  next: CallHandler<any>, ): Promise<Observable<any>> {
        let url;
        const ttl = 10;
        switch (context.getType()) {
            case 'http':
                url = context.switchToHttp().getRequest().url;
                break;
            default:
                break;
        }

        const cochKey = this.redisService.getCacheKey(url);
        const data = await this.redisService.get('cochKey');

        if (data ) {
            return of(data);
        }

        return next.handle().pipe( )
        tap(
            async (value) => {
                await this.redisService.set({key :cochKey , value , ttl})
            }
        )
        
    }

}


