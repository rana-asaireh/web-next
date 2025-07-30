import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import {IWindowRecaptcha} from '@auth/_lib/models/recaptcha.interface';
import {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {RECAPTCHA_API} from '@bloovo/web-core/constants';
import {showDangerToast} from '@bloovo/web-core/utils';

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_API_KEY;

/**
 * Custom hook to manage Google reCAPTCHA integration.
 * @param {RecaptchaActionEnum} param0.action - Action to specify for reCAPTCHA verification.
 * @returns {Object} - Returns the `executeRecaptcha` function to execute reCAPTCHA.
 */
const useRecaptcha = ({
	action
}: {
	action: RecaptchaActionEnum;
}): {
	executeRecaptcha: () => Promise<string>;
} => {
	const t = useTranslations('core');

	/**
	 * Dynamically loads the reCAPTCHA script if not already present.
	 * Ensures the script is only added once to the document head.
	 */
	const loadRecaptcha = async (): Promise<void> => {
		const existingScript = document?.getElementById('recaptcha');
		if (!siteKey || existingScript) return;
		const script = document.createElement('script');
		script.src = RECAPTCHA_API({siteKey});
		script.id = 'recaptcha';

		return new Promise((resolve, reject) => {
			script.onload = () => resolve();
			script.onerror = (error) => reject(new Error(`${error}`));
			document.head.appendChild(script);
		});
	};

	/**
	 * Executes the reCAPTCHA verification process and returns the token.
	 * Throws an error and shows a danger toast if the verification fails.
	 */
	const executeRecaptcha = async (): Promise<string> => {
		try {
			const recaptcha = (window as IWindowRecaptcha)?.grecaptcha
				?.enterprise;
			if (!recaptcha || !siteKey) return '';
			await new Promise<void>((resolve) => recaptcha.ready(resolve));

			return await recaptcha.execute(siteKey, {action});
		} catch (error) {
			showDangerToast({
				title: t('access_denied'),
				message: ''
			});
			throw new Error(`${error}`);
		}
	};

	/**
	 * Removes the reCAPTCHA badge and script from the document.
	 */
	const removeRecaptcha = () => {
		const recaptchaBadge = document?.querySelector('.grecaptcha-badge');
		if (recaptchaBadge) {
			recaptchaBadge.remove();
		}

		const recaptchaScript = document.getElementById('recaptcha');
		if (recaptchaScript) {
			recaptchaScript.remove();
		}

		delete (window as IWindowRecaptcha)?.grecaptcha;
	};

	useEffect(() => {
		loadRecaptcha();

		return () => {
			//to remove recaptcha after unmount/leave the page
			removeRecaptcha();
		};
	}, []);

	return {executeRecaptcha};
};

export default useRecaptcha;
