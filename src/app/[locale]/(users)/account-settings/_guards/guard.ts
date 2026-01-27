// import {ACCOUNT_SETTINGS_PERMISSIONS} from '@users/_lib/permissions/account-settings.permissions';
// import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
// import {IUserFullData} from '@users/_lib/models/user-data.interface';

// /**
//  * Checks if the user is allowed to access the change password page.
//  * @param {object} params - The parameters including user and websiteSettings.
//  * @param {IUserFullData} params.user - The user data.
//  * @param {IWebsiteSettings} params.websiteSettings - The website settings.
//  * @returns {boolean} - Returns true if the user is allowed to access change password.
//  */

// export const isAllowedToAccessAccountSettingsPage = ({
// 	_user
// }: {
// 	_user: IUserFullData;
// 	websiteSettings?: IWebsiteSettings;
// }): boolean => {
// 	const {isVisible} = ACCOUNT_SETTINGS_PERMISSIONS.canViewAccountSettingsPage({_user}) || {};

// 	return !!isVisible;
// };
