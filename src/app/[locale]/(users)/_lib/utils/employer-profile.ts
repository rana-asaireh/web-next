import {
	IEmployer,
	IProfileDetails,
	IProfileInfoSubtitles
} from '@users/_lib/models/employer-profile.interface';
import {ITranslations} from '@/core/ui/components/models/translation.interface';

export const getProfileSubtitles = ({
	profileData,
	locale
}: {
	profileData: IEmployer;
	locale: keyof ITranslations;
}): IProfileInfoSubtitles => {
	return {
		sector: profileData?.sector?.translations?.[locale]?.Employer || '',
		type: profileData?.companyType?.translations?.[locale]?.Employer || '',
		numberOfEmployees:
			profileData?.numberOfEmployees?.translations?.[locale]?.Employer ||
			'',
		crNumber: profileData?.crNumber || '',
		website: profileData?.website || ''
	};
};

export const getEmployerProfileDetails = (
	profileData: IEmployer,
	locale: keyof ITranslations,
	t: (key: string) => string
): IProfileDetails => {
	const country =
		profileData?.country?.translations?.[locale]?.Employer ?? '';
	const city = profileData?.city?.translations?.[locale]?.Employer ?? '';
	const contactInfo = profileData?.contactInfo;

	const contactDetails = {
		phoneNumber: contactInfo?.phoneNumber ?? '-',
		email: profileData?.companyEmail ?? '-'
	};
	const addressDetails = {
		addressLine1: contactInfo?.addressLine1,
		addressLine2: contactInfo?.addressLine2,
		poBox: contactInfo?.poBox,
		countryCityAddress: country ? `${country}${t('comma')} ${city}` : city
	};

	return {
		contactDetails,
		addressDetails
	};
};

export const getEmployerLocation = ({
	profileData
}: {
	profileData: IEmployer;
}): string => {
	return `${profileData?.country?.name} - ${profileData?.city?.name}`;
};
