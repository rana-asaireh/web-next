import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export interface IGuards {
	[key: string]:
		| boolean
		| ((
				user: IUserFullData,
				websiteSettings?: IWebsiteSettings
		  ) => boolean);
}
