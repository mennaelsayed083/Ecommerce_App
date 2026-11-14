
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

enum GenderEnum {
    Male = 'male',
    Female = 'female',
}

@Schema({ timestamps: true })
export class User {

    @Prop({ required: true, type: String })
    name!: string;

    @Prop({  required: true,    type: String,  default: GenderEnum.Male, enum: GenderEnum,})
    gender?: string;

    @Prop({ type: String, default: '0' })
    role!: string;

    @Prop({ required: true, type: String, unique: true })
    email!: string;

    @Prop({ required: true, type: String,  })
    password!: string;

    @Prop({ type: String, unique: true, sparse: true })
    phone?: string;

    @Prop({ type: String,default: 'local', enum: ['local', 'google', 'github'], })
    provider!: string;
    
    @Prop({ type: String })
    profileImageKey?: string;

    @Prop({ type: Boolean , default:false })
    isVerified :boolean
}

export type UserDocument = HydratedDocument<User>;

export const userSchema = SchemaFactory.createForClass(User);

