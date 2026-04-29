import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IUsePublicJobShareModalResult} from '@jobs/_lib/models/public-job-search.interface';
import {getSocialOptions} from '@jobs/_lib/utils/jobs';

export const useShareJob = ({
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
	const [emailError, setEmailError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const socialMediaSettings = settings?.social_media || {};
	const isLoggedIn = !!userLightData?.accessToken;

	const handleSocialShare = (href: string, source: string) => {
		const encodedURL = encodeURIComponent(`${url}?source=${source}`);
		window.open(`${href}${encodedURL}`, '_blank');
	};

	const validateEmail = (val: string) => {
		if (!val.trim()) {
			setEmailError(t('email_required'));

			return false;
		}
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(val)) {
			setEmailError(t('invalid_email'));

			return false;
		}
		setEmailError(null);

		return true;
	};

	const handleEmailShare = async () => {
		if (isSubmitting || !validateEmail(email)) return;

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

	const socialOptions = getSocialOptions(socialMediaSettings);
	const isAllShareOptionsOff = settings?.is_all_share_options_off ?? false;

	return {
		t,
		socialOptions,
		email,
		emailError,
		isSubmitting,
		isLoggedIn,
		showEmailIcon: !!socialMediaSettings.show_email_icon,
		isAllShareOptionsOff: !!isAllShareOptionsOff,
		setEmail: (val: string) => {
			setEmail(val);
			if (emailError) setEmailError(null);
		},
		handleSocialShare,
		handleEmailShare
	};
};
