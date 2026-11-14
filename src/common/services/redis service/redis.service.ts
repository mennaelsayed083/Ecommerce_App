import { Injectable } from '@nestjs/common';


import { Types } from 'mongoose';
import { createClient, RedisClientType } from 'redis';
import { env } from '../../../config/env.services.js';

@Injectable()
export class RedisService {
    private client: RedisClientType;

    constructor() {
        this.client = createClient({
            url: env.redisURI as string,
        });

        this.handleConnection();

        void this.connection();
    }

    handleConnection() {
        this.client.on('error', (error) => {
            console.error('Redis client error:', error);
        });

        this.client.on('ready', () => {
            console.log('Redis connected successfully');
        });
    }

    async connection() {
        if (!this.client.isOpen) {
            try {
                await this.client.connect();
            } catch (error) {
                console.error('Redis connection error:', error);
            }
        }
    }

    getCacheKey (url :string){
        return `Request ::${url} `
    }

    createRevokeToken({
        userId,
        token,
    }: {
        userId: Types.ObjectId;
        token: string;
    }): string {
        return `revokeToken::${userId}::${token}`;
    }

    async set({
        key,
        value,
        ttl,
    }: {
        key: string;
        value: any;
        ttl?: number;
    }): Promise<void> {
        await this.connection();

        let data: string;

        if (typeof value === 'object' && value !== null) {
            data = JSON.stringify(value);
        } else {
            data = String(value);
        }

        if (ttl && ttl > 0) {
            await this.client.set(key, data, {
                EX: ttl,
            });
        } else {
            await this.client.set(key, data);
        }
    }

    async get(key: string): Promise<any> {
        await this.connection();

        const data = await this.client.get(key);

        if (data === null) {
            return null;
        }

        try {
            return JSON.parse(data);
        } catch {
            return data;
        }
    }

    async delete(key: string): Promise<void> {
        await this.connection();

        await this.client.del(key);
    }

    async isTokenRevoked({
        userId,
        token,
    }: {
        userId: Types.ObjectId;
        token: string;
    }): Promise<boolean> {
        await this.connection();

        const key = this.createRevokeToken({
            userId,
            token,
        });

        const result = await this.client.exists(key);

        return result === 1;
    }

    async disconnect(): Promise<void> {
        if (this.client.isOpen) {
            await this.client.quit();
        }
    }
}
