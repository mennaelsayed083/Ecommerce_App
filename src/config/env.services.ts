
import dotenv from "dotenv";

dotenv.config({ path: [".env.dev", ".env.prod"] });

export const env = {
    get port() {
        return process.env.PORT || 3000;
    },

    get databaseURL() {
        return process.env.DATABASE_URL;
    },

    get salt() {
        return Number(process.env.SALT_ROUNDS || 10);
    },

    get jwtAdminSignature() {
        return process.env.JWT_ADMIN_ACCESS_SECRET as string;
    },

    get jwtUserSignature() {
        return process.env.JWT_USER_ACCESS_SECRET as string;
    },

    get jwtAdminRefreshSignature() {
        return process.env.JWT_ADMIN_REFRESH_SECRET as string;
    },

    get jwtUserRefreshSignature() {
        return process.env.JWT_USER_REFRESH_SECRET as string;
    },

    get redisURI() {
        return process.env.REDIS_URL;
    },
};













