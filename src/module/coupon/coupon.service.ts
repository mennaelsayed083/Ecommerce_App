import { BadRequestException, Body, Injectable, NotFoundException, Req } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Coupon } from '../../database/model/coupon.model.js';
import {  Model } from 'mongoose';

@Injectable()
export class CouponService {
  constructor(
    @InjectModel(Coupon.name) private readonly model:Model<Coupon>
  ){}

  async getAllCoupons() {
    let data = await this.model.find().populate('createBy' , 'name')
    if (data.length == 0) {
      throw new NotFoundException('coupon not found')
    }
    return data
  }

  async createCoupons (body:any , user:any) {
    let {code ,expire ,discount } =body
    let addCoupon = await this.model.create({
      code ,expire ,discount ,createdBy:user.id
    })
    if (addCoupon) {
      return addCoupon
    }
    throw new BadRequestException('coupon not added')
    
  }

}
