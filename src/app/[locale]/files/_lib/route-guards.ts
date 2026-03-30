import {IGuards} from '@auth/_lib/models/guard.interface';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';
import {isAllowedToAccessFilesDownloadPage} from '@files/download/_guards/guard';
import {isAllowedToAccessViewFilesPage} from '@files/view/_guards/guard';
import {ReadonlyURLSearchParams} from 'next/navigation';

export const FILES_GUARDS: IGuards = {
	[FILES_ROUTES.DOWNLOAD]: (user, websiteSettings, searchParams?: ReadonlyURLSearchParams) =>
		isAllowedToAccessFilesDownloadPage(user, websiteSettings, searchParams),
	[FILES_ROUTES.VIEW]: (user, websiteSettings, searchParams?: ReadonlyURLSearchParams) =>
		isAllowedToAccessViewFilesPage(user, websiteSettings, searchParams)
};
