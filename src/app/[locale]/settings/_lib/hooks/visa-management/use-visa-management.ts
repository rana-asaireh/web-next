import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from '../../constants/routes.constants';
import {
	IUseVisaManagement,
	IUseVisaManagementProps
} from '@settings/_lib/models/visa-management.interface';
import {getRouteWithLocale} from '@/app/[locale]/(core-adapter)/_lib/utils/general';
import {mutate} from 'swr';
import useNavigationTransition from '@/app/[locale]/(core-adapter)/_lib/hooks/use-navigation-transition';

export const useVisaManagement = ({
	closeDeleteModal,
	closeRestoreModal
}: IUseVisaManagementProps): IUseVisaManagement => {
	const {isPending, navigate} = useNavigationTransition();
	const [loadingDeleteVisa, setLoadingDeleteVisa] = useState<boolean>(false);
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
			await mutate(
				`${VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST}?${queryString}`
			);

			closeDeleteModal?.();
			closeRestoreModal?.();
		} finally {
			setLoadingDeleteVisa(false);
		}
	};

	const navigateToEdit = (visaId: string): void => {
		if (isPending) return;
		const editVisaRoute = getRouteWithLocale({
			route: VISA_MANAGEMENT_SETTINGS_ROUTES.UPDATE_VISA.replace(
				'[id]',
				visaId
			)
		});
		// router.push(editVisaRoute);
		navigate(editVisaRoute);
	};

	const navigateToCreate = (): void => {
		if (isPending) return;
		const createVisaRoute = getRouteWithLocale({
			route: VISA_MANAGEMENT_SETTINGS_ROUTES.CREATE_VISA
		});
		navigate(createVisaRoute);
	};

	return {
		loading: loadingDeleteVisa,
		deleteVisa,
		navigateToEdit,
		navigateToCreate
	};
};
