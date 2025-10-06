import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from '../../constants/routes.constants';
import {useLocale} from 'next-intl';
import {IUseVisaManagement} from '@settings/_lib/models/visa-management.interface';

export const useVisaManagement = (): IUseVisaManagement => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const locale = useLocale();
	const router = useRouter();

	const deleteVisa = async ({
		visaId,
		restore = false,
		t
	}: {
		visaId: string;
		restore?: boolean;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);

		try {
			await kbFetch(
				`${VISA_MANAGEMENT_LINKS.DELETE_VISA(visaId)}?_restore=${restore}`,
				{
					method: 'DELETE'
				}
			);

			const message = restore
				? t('visa_restored_successfully')
				: t('visa_deleted_successfully');

			showSuccessToast({
				title: t('success'),
				message
			});

			// Revalidate the visa list
			revalidateByBaseApiKeys({
				keysToRevalidate: [VISA_MANAGEMENT_LINKS.GET_ALL_VISAS],
				revalidate: true
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

	const navigateToEdit = (visaId: string): void => {
		router.push(
			`/${locale}${VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA.replace('[id]', visaId)}`
		);
	};

	const navigateToCreate = (): void => {
		router.push(`/${locale}${VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA}`);
	};

	return {
		loading,
		error,
		deleteVisa,
		navigateToEdit,
		navigateToCreate
	};
};
