import { IUserData } from "@users/_lib/models/user-data.interface";


export const isAllowedToAccessCreateQuestionBuilder = ({user}: {user: IUserData}): boolean => {
    //TODO: Add proper permission checks here
    if (!user || !user?.permissions) return false;
    return true
};
