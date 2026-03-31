import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessFoldersList} from '@folders/_guards/guard';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

export const FOLDERS_GUARDS: IGuards = {
	[FOLDER_ROUTES.FOLDER_LIST]: (user: IUserFullData, websiteSettings?: IWebsiteSettings) =>
		isAllowedToAccessFoldersList({user, websiteSettings})
};
