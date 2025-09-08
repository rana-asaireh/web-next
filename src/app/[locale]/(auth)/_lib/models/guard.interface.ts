import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';

export interface IGuards {
	[key: string]: boolean | ((user: IUserLightDataWithPermissions) => boolean);
}
