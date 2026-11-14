export declare const env: {
    readonly port: string | 3000;
    readonly databaseURL: string | undefined;
    readonly salt: number;
    readonly jwtSecret: string;
    readonly jwtExpiresIn: string;
    readonly jwtAdminSignature: string;
    readonly jwtUserSignature: string;
    readonly jwtAdminRefreshSignature: string;
    readonly jwtUserRefreshSignature: string;
};
