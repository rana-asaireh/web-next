import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {SCREEN_VISIBILITY_APIS} from '@system-admin/_lib/constants/apis';

export const useScreenVisibilityForm = (): {onSubmit: (data: FieldValues) => Promise<void>} => {
	const t = useTranslations('screen_visibility');
	const {setErrors} = useError();
	const {reValidateWebsiteSettings} = useWebsiteSettings();

	const onSubmit = async (data: FieldValues): Promise<void> => {
		const screens = Object.entries(data).map(([key, visible]) => ({
			key,
			visible: Boolean(visible)
		}));

		try {
			await kbFetch(SCREEN_VISIBILITY_APIS.UPDATE_SCREENS, {
				method: 'PUT',
				payload: {screens}
			});
			reValidateWebsiteSettings();
			showSuccessToast({
				message: t('updated_successfully')
			});
		} catch (error) {
			setErrors(error as Error);
		}
	};

	return {onSubmit};
};
