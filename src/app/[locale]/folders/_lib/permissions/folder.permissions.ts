import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {SCREEN_KEYS} from '@settings/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isScreenVisible} from '@settings/_lib/utils/screen-visibility';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const FOLDERS_PERMISSIONS = {
	canViewFolderPage: ({websiteSettings}: {websiteSettings?: IWebsiteSettings}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			requiredPermissions: [USER_PERMISSIONS.FOLDERS_LIST],
			isVisible: !isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.FOLDERS})
		};
	}
};
