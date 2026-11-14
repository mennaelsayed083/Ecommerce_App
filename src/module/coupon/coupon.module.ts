import { Module } from '@nestjs/common';
import { CouponService } from './coupon.service.js';
import { CouponController } from './coupon.controller.js';
import {  CouponModel } from '../../database/model/coupon.model.js';

@Module({
  imports:[CouponModel],
  controllers: [CouponController],
  providers: [CouponService],
})
export class CouponModule {}
