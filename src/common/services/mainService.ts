
import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MainService {
    async sendEmail(data: {
        to: string;
        subject: string;
        text: string;
    }) {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        return await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: data.to,
            subject: data.subject,
            text: data.text,
        });
    }
}