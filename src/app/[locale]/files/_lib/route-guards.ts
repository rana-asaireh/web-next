import {IGuards} from '@auth/_lib/models/guard.interface';
import {FILES_ROUTES} from './constants/routes.constants';
import {isAllowedToAccessFilesDownloadPage} from '@files/download/_guards/guard';
import {ReadonlyURLSearchParams} from 'next/navigation';

export const FILES_GUARDS: IGuards = {
	[FILES_ROUTES.DOWNLOAD]: (_user, _websiteSettings, searchParams?: ReadonlyURLSearchParams) =>
		isAllowedToAccessFilesDownloadPage(searchParams)
};
