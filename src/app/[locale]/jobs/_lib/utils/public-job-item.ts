'use client';

import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {getDataTranslation, getStreamableFileUrl} from '@bloovo/web-core/utils';
import {
	IFormattedLandingJobItem,
	ILandingJobItem
} from '@jobs/_lib/models/landing-job-item.interface';

export const publicJobItem = ({
	publicJobItems,
	locale
}: {
	publicJobItems?: ILandingJobItem[];
	locale: LanguagesAbbreviations;
}): IFormattedLandingJobItem[] => {
	return (
		publicJobItems?.map((landingJobItem) => {
			const jobInformation = landingJobItem?.jobInformation;
			const companyLogo = landingJobItem?.employer?.companyLogo;

			return {
				_id: landingJobItem?._id,
				country: getDataTranslation({
					field: jobInformation?.country,
					defaultValue: jobInformation?.country?.name,
					locale
				}),
				companyLogo: companyLogo
					? getStreamableFileUrl({
						id: companyLogo
					})
					: null,
				city: getDataTranslation({
					field: jobInformation?.city,
					defaultValue: jobInformation?.city?.name,
					locale
				}),
				publishedDate: jobInformation?.startDate,
				jobTitle: jobInformation?.jobTitle,
				translations: landingJobItem?.employer.translations
			};
		}) || []
	);
};
