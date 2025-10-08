import {useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from '../../constants/routes.constants';
import {
	IUseVisaManagement,
	IUseVisaManagementProps
} from '@settings/_lib/models/visa-management.interface';
import {getRouteWithLocale} from '@/app/[locale]/(core-adapter)/_lib/utils/general';

export const useVisaManagement = ({
	closeDeleteModal,
	closeRestoreModal
}: IUseVisaManagementProps): IUseVisaManagement => {
	const [loadingDeleteVisa, setLoadingDeleteVisa] = useState<boolean>(false);
	const router = useRouter();

	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();

	const deleteVisa = async ({
		visaId,
		restore = false,
		t
	}: {
		visaId: string;
		restore?: boolean;
		t: ITranslateFunction;
	}): Promise<void> => {
		setLoadingDeleteVisa(true);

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
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST}?${queryString}`
				],
				revalidate: true
			});
			closeDeleteModal?.();
			closeRestoreModal?.();
		} finally {
			setLoadingDeleteVisa(false);
		}
	};

	const navigateToEdit = (visaId: string): void => {
		const editVisaRoute = getRouteWithLocale({
			route: VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA.replace(
				'[id]',
				visaId
			)
		});
		router.push(editVisaRoute);
	};

	const navigateToCreate = (): void => {
		const createVisaRoute = getRouteWithLocale({
			route: VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA
		});
		router.push(createVisaRoute);
	};

	return {
		loading: loadingDeleteVisa,
		deleteVisa,
		navigateToEdit,
		navigateToCreate
	};
};
