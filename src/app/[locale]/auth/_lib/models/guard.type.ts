import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export type GuardFn = (user: IUserFullData, websiteSettings?: IWebsiteSettings) => boolean;
