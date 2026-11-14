
import { Module } from '@nestjs/common';
import { MainService } from './mainService.js';

@Module({
    providers: [MainService],
    exports: [MainService],
})
export class MainModule {}