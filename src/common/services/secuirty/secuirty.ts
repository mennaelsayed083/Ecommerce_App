

import bcrypt from "bcrypt";
import { env } from "../../../config/env.services.js";


export const generatHash = async ({
    planText,
    salt = env.salt
}: {
    planText: string;
    salt?: number;
}): Promise<string> => {

    return await bcrypt.hash(planText, salt);
};

export const compareHash = async ({
    planText,
    cypherText
}: {
    planText: string;
    cypherText: string;
}): Promise<boolean> => {

    return await bcrypt.compare(planText, cypherText);
};