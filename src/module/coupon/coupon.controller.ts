import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { CouponService } from './coupon.service.js';
import { InjectModel } from '@nestjs/mongoose';
import { Coupon } from '../../database/model/coupon.model.js';
import { Model, model } from 'mongoose';
import { AuthGuardGuard } from '../../common/grud/auth-guard/auth-guard.guard.js';

@Controller('coupon')
export class CouponController {
  constructor(
    private readonly couponService: CouponService,
    @InjectModel(Coupon.name) private readonly coupon:Model<Coupon>

  ) {}
  

    @Get('/')
    async  getAllCoupons(){
      let data = await this.couponService.getAllCoupons()
    return data
    }

    @UseGuards(AuthGuardGuard)
    @Post('/')
    async createCoupons(
      @Body() body:any ,
      @Req() req:any
    ){
      let data = await this.couponService.createCoupons(body ,req.user)
    return data
    }

  }

