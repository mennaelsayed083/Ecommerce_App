var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
import { Injectable } from '@nestjs/common';
import { createClient } from 'redis';
import { env } from '../../../config/env.services.js';
let RedisService = (() => {
    let _classDecorators = [Injectable()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var RedisService = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            RedisService = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        client;
        constructor() {
            this.client = createClient({
                url: env.redisURI,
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
                }
                catch (error) {
                    console.error('Redis connection error:', error);
                }
            }
        }
        createRevokeToken({ userId, token, }) {
            return `revokeToken::${userId}::${token}`;
        }
        async set({ key, value, ttl, }) {
            await this.connection();
            let data;
            if (typeof value === 'object' && value !== null) {
                data = JSON.stringify(value);
            }
            else {
                data = String(value);
            }
            if (ttl && ttl > 0) {
                await this.client.set(key, data, {
                    EX: ttl,
                });
            }
            else {
                await this.client.set(key, data);
            }
        }
        async get(key) {
            await this.connection();
            const data = await this.client.get(key);
            if (data === null) {
                return null;
            }
            try {
                return JSON.parse(data);
            }
            catch {
                return data;
            }
        }
        async delete(key) {
            await this.connection();
            await this.client.del(key);
        }
        async isTokenRevoked({ userId, token, }) {
            await this.connection();
            const key = this.createRevokeToken({
                userId,
                token,
            });
            const result = await this.client.exists(key);
            return result === 1;
        }
        async disconnect() {
            if (this.client.isOpen) {
                await this.client.quit();
            }
        }
    };
    return RedisService = _classThis;
})();
export { RedisService };
