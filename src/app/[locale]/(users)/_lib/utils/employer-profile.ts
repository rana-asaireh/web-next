import {ITranslations} from '@bloovo/web-core/ui';
import {getUserFullAddress} from '@bloovo/web-core/utils';
import {
	IEmployer,
	IProfileDetails,
	IProfileInfoSubtitles
} from '@users/_lib/models/employer-profile.interface';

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
	const {phoneNumber, addressLine1, addressLine2, poBox} =
		profileData?.contactInfo || {};
	const contactAddress = getUserFullAddress({
		city,
		country,
		t
	});
	const contactDetails = {
		phoneNumber: phoneNumber ?? '-',
		email: profileData?.companyEmail ?? '-'
	};
	const addressDetails = {
		addressLine1: `${addressLine1 ?? ''}`,
		addressLine2: `${addressLine2 ?? ''}`,
		poBox: `${poBox ?? ''}`,
		countryCityAddress: contactAddress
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
