import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IUsePublicJobShareModalResult} from '@jobs/_lib/models/public-job-search.interface';
import {getSocialOptions} from '@jobs/_lib/utils/jobs';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';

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
	const {error, setErrors, resetErrors} = useError();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const socialMediaSettings = settings?.social_media || {};
	const isLoggedIn = !!userLightData?.accessToken;

	const handleSocialShare = (href: string, source: string) => {
		const encodedURL = encodeURIComponent(`${url}?source=${source}`);
		window.open(`${href}${encodedURL}`, '_blank');
	};

	const handleEmailShare = async () => {
		if (isSubmitting) return;

		setIsSubmitting(true);
		resetErrors();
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
		} catch (error) {
			setErrors(error as Errors);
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
		emailError: error?.errors[0]?.error?.message,
		isSubmitting,
		isLoggedIn,
		showEmailIcon: !!socialMediaSettings.show_email_icon,
		isAllShareOptionsOff: !!isAllShareOptionsOff,
		setEmail: (val: string) => {
			setEmail(val);
			if (error) resetErrors();
		},
		handleSocialShare,
		handleEmailShare
	};
};
