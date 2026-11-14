
import {CanActivate, ExecutionContext, Injectable, UnauthorizedException,}from '@nestjs/common';
import jwt, { JwtPayload } from 'jsonwebtoken';
import type { Request } from 'express';
import { env } from '../../../config/env.services.js';
import { CTXType } from '../../interfaces/context.interface.js';
import { GqlExecutionContext } from '@nestjs/graphql';


interface AuthenticatedRequest extends Request {
    user?: {
        _id: string;
        role: string;
    };
}

@Injectable()
export class AuthGuardGuard implements CanActivate {

    canActivate(context: ExecutionContext): boolean {

        let request;
        switch (context.getType<CTXType>()) {
            case "http":
                request =  context.switchToHttp().getRequest<AuthenticatedRequest>();

                break;
            case "graphql" :
            request =GqlExecutionContext.create(context).getContext().req
            break;
            default:
                break;
        }
        console.log(request);
        
        const [flag, token] =  request.headers.authorization?.split(' ') || [];

        if (flag !== 'Bearer' || !token) {
            throw new UnauthorizedException('Bearer token is required');
        }

        try {
            const decoded = jwt.decode(token) as JwtPayload | null;

            if (!decoded || typeof decoded === 'string') {
                throw new UnauthorizedException('Invalid token');
            }

            let signature: string;

            switch (decoded.aud) {
                case 'User':
                    signature = env.jwtUserSignature;
                    break;

                case 'Admin':
                    signature = env.jwtAdminSignature;
                    break;

                default:
                    throw new UnauthorizedException('Invalid role');
            }

            const decodedData = jwt.verify(
                token,
                signature,
            ) as JwtPayload;

            if (!decodedData.id) {
                throw new UnauthorizedException('Invalid token');
            }

            request.user = {
                _id: String(decodedData.id),
                role: String(decodedData.aud),
            };

            return true;

        } catch {
            throw new UnauthorizedException('Invalid or expired token');
        }
    }
}
