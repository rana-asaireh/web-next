import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {SOCIAL_BUTTONS_URL, APPLICATIONS_SOURCE} from '../constants/public-jobs.constants';
import {JOBS_API_LINKS} from '../constants/apis';
import {IUsePublicJobShareModalResult} from '../models/public-job-search.interface';

export const usePublicJobShareModal = ({
	jobId,
	url,
	onClose
}: {
	jobId: string;
	url: string;
	onClose: () => void;
}): IUsePublicJobShareModalResult => {
	const t = useTranslations('public_jobs');
	const {settings} = useWebsiteSettings();
	const {userLightData} = useCurrentUserContext();
	const [email, setEmail] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const socialMediaSettings = settings?.social_media || {};
	const isLoggedIn = !!userLightData?.accessToken;

	const handleSocialShare = (href: string, source: string) => {
		const encodedURL = encodeURIComponent(`${url}?source=${source}`);
		window.open(`${href}${encodedURL}`, '_blank');
	};

	const handleEmailShare = async () => {
		if (!email.trim() || isSubmitting) return;

		setIsSubmitting(true);
		try {
			await kbFetch(JOBS_API_LINKS.SHARE_VIA_EMAIL, {
				method: 'POST',
				payload: {email: email.trim(), jobId}
			});
			showSuccessToast({
				t,
				title: t('share_via_email_msg'),
				message: ''
			});
			onClose();
		} finally {
			setIsSubmitting(false);
		}
	};

	const socialOptions = [
		{
			id: APPLICATIONS_SOURCE.FACEBOOK,
			icon: 'facebook',
			color: '#1877F2',
			href: SOCIAL_BUTTONS_URL.FACEBOOK,
			visible: !!socialMediaSettings.show_facebook_icon
		},
		{
			id: APPLICATIONS_SOURCE.TWITTER,
			icon: 'x',
			color: '#000000',
			href: SOCIAL_BUTTONS_URL.TWITTER,
			visible: !!socialMediaSettings.show_twitter_icon
		},
		{
			id: APPLICATIONS_SOURCE.LINKEDIN,
			icon: 'linkedin',
			color: '#0A66C2',
			href: SOCIAL_BUTTONS_URL.LINKEDIN,
			visible: !!socialMediaSettings.show_linkedIn_icon
		},
		{
			id: APPLICATIONS_SOURCE.WHATSAPP,
			icon: 'whatsapp',
			color: '#25D366',
			href: SOCIAL_BUTTONS_URL.WHATSAPP,
			visible: !!socialMediaSettings.show_whatsapp_icon
		}
	].filter((opt) => opt.visible);

	const isAllShareOptionsOff = settings?.is_all_share_options_off ?? false;

	return {
		t,
		socialOptions,
		email,
		isSubmitting,
		isLoggedIn,
		showEmailIcon: !!socialMediaSettings.show_email_icon,
		isAllShareOptionsOff: !!isAllShareOptionsOff,
		setEmail,
		handleSocialShare,
		handleEmailShare
	};
};
