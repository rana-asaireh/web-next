import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {mutate} from 'swr';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {APPLICATIONS_SOURCE, SOCIAL_BUTTONS_URL} from '@jobs/_lib/constants/constants';
import {ISocialMediaSettings} from '@settings/_lib/models/website-settings.interface';
import {ISocialOption} from '@jobs/_lib/models/public-job-search.interface';

export const revalidateJobPost = ({jobPost}: {jobPost: IJobDoc | null}): void => {
	mutate(`${JOBS_API_LINKS.GET_JOB_BY_ID}`.replace('{id}', jobPost?._id as string));
};

export const getSocialOptions = (socialMediaSettings: ISocialMediaSettings): ISocialOption[] => {
	const {FACEBOOK, TWITTER, LINKEDIN, WHATSAPP} = APPLICATIONS_SOURCE;
	const {show_facebook_icon, show_twitter_icon, show_linkedIn_icon, show_whatsapp_icon} = socialMediaSettings;

	return [
		{
			id: FACEBOOK,
			icon: 'facebook',
			color: '#1877F2',
			href: SOCIAL_BUTTONS_URL.FACEBOOK,
			visible: !!show_facebook_icon
		},
		{
			id: TWITTER,
			icon: 'x',
			color: '#000000',
			href: SOCIAL_BUTTONS_URL.TWITTER,
			visible: !!show_twitter_icon
		},
		{
			id: LINKEDIN,
			icon: 'linkedin',
			color: '#0A66C2',
			href: SOCIAL_BUTTONS_URL.LINKEDIN,
			visible: !!show_linkedIn_icon
		},
		{
			id: WHATSAPP,
			icon: 'whatsapp',
			color: '#25D366',
			href: SOCIAL_BUTTONS_URL.WHATSAPP,
			visible: !!show_whatsapp_icon
		}
	].filter((opt) => opt.visible);
};
