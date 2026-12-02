import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable, tap } from 'rxjs';

@Injectable()
export class LogginInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    console.log('before controller');
    const now = Date.now()
    return next.handle().pipe(

   

      map(
        (data)=>{
          console.log('after controller');
          return{
            data,
            statusCode:201,
            request_time:Date.now()-now,
          }
          
        }
      )


    )
  }
}
