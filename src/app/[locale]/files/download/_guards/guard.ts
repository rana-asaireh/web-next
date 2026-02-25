/**
 * Checks if the user is allowed to access the files download page based on fileKey param.
 *  @param {object} searchParams - The search parameters from the URL.
 *  @returns {boolean} - Returns true if fileKey param exists, false otherwise.
 */

import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {ReadonlyURLSearchParams} from 'next/navigation';

export const isAllowedToAccessFilesDownloadPage = (
	user: IUserFullData,
	_websiteSettings?: IWebsiteSettings,
	searchParams?: ReadonlyURLSearchParams
): boolean => {
	if (!searchParams?.get('public_action_id')) {
		return !!user._id && !!searchParams?.get('fileKey');
	}

	return !!searchParams?.get('fileKey');
};
