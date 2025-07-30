import {
	IconBrandFacebook,
	IconBrandX,
	IconBrandLinkedin,
	IconBrandInstagram
} from '@tabler/icons-react';
import {ISocialButton} from '@users/_lib/models/social-button.interface';
import {IContactInfo} from '@users/_lib/models/employer-profile.interface';

export const getSocialButtons = (
	employerContactData: IContactInfo
): ISocialButton[] => {
	return [
		{
			icon: IconBrandFacebook,
			key: 'facebook',
			url: employerContactData?.facebookUrl
		},
		{icon: IconBrandX, key: 'X', url: employerContactData?.xUrl},
		{
			icon: IconBrandLinkedin,
			key: 'linkedin',
			url: employerContactData?.linkedinUrl
		},
		{
			icon: IconBrandInstagram,
			key: 'instagram',
			url: employerContactData?.instagramUrl
		}
	];
};

export const LOGIN_COOKIE_EXPIRATION_PERIOD = 60 * 60 * 24 * 30;

export const JOBSEEKER_ROUTES = {
	JOBSEEKER_PROFILE: '/jobseeker/profile/[jobseekerId]'
};

export const ACCOUNT_ADMIN = 'account-admin';

export const ADMIN_EMPLOYERS_ROUTES = {
	ADMIN_EMPLOYERS: '/employer/list',
	COMPANIES: '#',
	EMPLOYERS_PROFILE: `/employer/[employerId]`
};
