import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';

export interface IGuards {
	[key: string]: boolean | ((user: IUserLoginData) => boolean);
}
