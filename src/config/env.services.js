import dotenv from 'dotenv';
dotenv.config({ path: [".env.dev", ".env.prod"] });
export const env = {
    get port() {
        return process.env.PORT || 3000;
    },
    get databaseURL() {
        return process.env.DATABASE_URL;
    },
    get salt() {
        return Number(process.env.SALT);
    },
    get jwtSecret() {
        return process.env.JWT_SECRET;
    },
    get jwtExpiresIn() {
        return process.env.JWT_EXPIRES_IN;
    },
    get jwtAdminSignature() {
        return process.env.JWT_ADMIN_SIGNATURE;
    },
    get jwtUserSignature() {
        return process.env.JWT_USER_SIGNATURE;
    },
    get jwtAdminRefreshSignature() {
        return process.env.JWT_ADMIN_REFRESH_SIGNATURE;
    },
    get jwtUserRefreshSignature() {
        return process.env.JWT_USER_REFRESH_SIGNATURE;
    },
    get redisURI() {
        return process.env.REDIS_URI;
    },
};
