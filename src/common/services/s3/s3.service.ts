

import {
    Injectable,
    InternalServerErrorException,
    BadRequestException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import {
    S3Client,
    PutObjectCommand,
    DeleteObjectCommand,
    GetObjectCommand,
} from '@aws-sdk/client-s3';

import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';

@Injectable()
export class S3Service {
    private readonly s3: S3Client;
    private readonly bucket: string;

    constructor(
        private readonly configService: ConfigService,
    ) {
        const region = this.configService.getOrThrow<string>(
            'AWS_REGION',
        );

        const accessKeyId = this.configService.getOrThrow<string>(
            'AWS_ACCESS_KEY_ID',
        );

        const secretAccessKey = this.configService.getOrThrow<string>(
            'AWS_SECRET_ACCESS_KEY',
        );

        this.bucket = this.configService.getOrThrow<string>(
            'AWS_BUCKET_NAME',
        );

        this.s3 = new S3Client({
            region,
            credentials: {
                accessKeyId,
                secretAccessKey,
            },
        });
    }

   
    async uploadImage(
        file: Express.Multer.File,
        folder: string,
    ): Promise<{ key: string; url: string }> {

        if (!file?.buffer) {
            throw new BadRequestException('Image file is required');
        }

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            throw new BadRequestException(
                'Only JPEG, PNG and WEBP images are allowed',
            );
        }

        const maxSize = 5 * 1024 * 1024;

        if (file.size > maxSize) {
            throw new BadRequestException(
                'Image size must not exceed 5MB',
            );
        }

        const extension = extname(file.originalname).toLowerCase();

        const key = `${folder}/${randomUUID()}${extension}`;

        try {
            await this.s3.send(
                new PutObjectCommand({
                    Bucket: this.bucket,
                    Key: key,
                    Body: file.buffer,
                    ContentType: file.mimetype,
                }),
            );

            const url = await this.getImageUrl(key);

            return {
                key,
                url,
            };

        } catch (error) {
            console.error('S3 upload error:', error);

            throw new InternalServerErrorException(
                'Failed to upload image',
            );
        }
    }

   
    async uploadProfileImage(
        file: Express.Multer.File,
        userId: string,
    ) {
        return this.uploadImage(
            file,
            `profile-images/${userId}`,
        );
    }

   
    async getImageUrl(key: string): Promise<string> {
        try {
            const command = new GetObjectCommand({
                Bucket: this.bucket,
                Key: key,
            });

            return await getSignedUrl(
                this.s3,
                command,
                {
                    expiresIn: 3600,
                },
            );

        } catch (error) {
            console.error('S3 signed URL error:', error);

            throw new InternalServerErrorException(
                'Failed to generate image URL',
            );
        }
    }

  
    async deleteImage(key: string): Promise<void> {
        try {
            await this.s3.send(
                new DeleteObjectCommand({
                    Bucket: this.bucket,
                    Key: key,
                }),
            );

        } catch (error) {
            console.error('S3 delete error:', error);

            throw new InternalServerErrorException(
                'Failed to delete image',
            );
        }
    }
}
