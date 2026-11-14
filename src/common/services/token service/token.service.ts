
import { Injectable,UnauthorizedException,} from '@nestjs/common';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { env } from "../../../config/env.services.js"

@Injectable()
export class TokenService {

    generateToken(user: any) {
        let signature: string;
        let refreshSignature: string;
        let audience: string;

        switch (String(user.role)) {
            case '0':
                signature = env.jwtAdminSignature as string;
                refreshSignature = env.jwtAdminRefreshSignature as string;
                audience = 'Admin';
                break;

            default:
                signature = env.jwtUserSignature as string;
                refreshSignature = env.jwtUserRefreshSignature as string;
                audience = 'User';
                break;
        }

        const accessToken = jwt.sign(
            { id: user._id },
            signature,
            {
                audience,
                expiresIn: '30m',
            },
        );

        const refreshToken = jwt.sign(
            { id: user._id },
            refreshSignature,
            {
                audience,
                expiresIn: '7d',
            },
        );

        return {
            accessToken,
            refreshToken,
        };
    }

    verifyToken(token: string, isRefreshToken = false) {
        try {
            const decoded = jwt.decode(token);

            if (!decoded || typeof decoded === 'string') {
                throw new UnauthorizedException('Invalid token');
            }

            const audience = decoded.aud;

            if (audience !== 'Admin' && audience !== 'User') {
                throw new UnauthorizedException('Invalid audience');
            }

            let signature: string;

            if (isRefreshToken) {
                signature =
                    audience === 'Admin'
                        ? env.jwtAdminRefreshSignature as string
                        : env.jwtUserRefreshSignature as string;
            } else {
                signature =
                    audience === 'Admin'
                        ? env.jwtAdminSignature as string
                        : env.jwtUserSignature as string;
            }

            return jwt.verify(token, signature, {
                audience,
            }) as JwtPayload;

        } catch {
            throw new UnauthorizedException(
                'Invalid or expired token',
            );
        }
    }
}
