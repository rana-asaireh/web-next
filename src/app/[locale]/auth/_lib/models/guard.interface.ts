import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ReadonlyURLSearchParams} from 'next/navigation';

export interface IGuards {
	[key: string]:
		| boolean
		| ((
				user: IUserFullData,
				websiteSettings?: IWebsiteSettings,
				searchParams?: ReadonlyURLSearchParams
		  ) => boolean);
}
