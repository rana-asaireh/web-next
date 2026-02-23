/**
 * Checks if the user is allowed to access the files download page based on fileKey param.
 *  @param {object} searchParams - The search parameters from the URL.
 *  @returns {boolean} - Returns true if fileKey param exists, false otherwise.
 */

import {ReadonlyURLSearchParams} from 'next/navigation';

export const isAllowedToAccessFilesDownloadPage = (searchParams?: ReadonlyURLSearchParams): boolean => {
	return !!searchParams?.get('fileKey');
};
