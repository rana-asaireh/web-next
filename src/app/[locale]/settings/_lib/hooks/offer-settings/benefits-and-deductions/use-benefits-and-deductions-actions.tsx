import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseBenefitsAndDeductionsActionsReturn} from '@settings/_lib/models/benefits-and-deductions.interface';

export const useBenefitsAndDeductionsActions = (): IUseBenefitsAndDeductionsActionsReturn => {
	const router = useRouter();
	const [isActionLoading, setIsActionLoading] = useState(false);
	const t = useTranslations('benefits_and_deductions');

	const benefitsAndDeductionsActions = ({id}: {id?: string}) => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(BENEFITS_AND_DEDUCTIONS_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async (payload: FieldValues) => {
				await kbFetch(BENEFITS_AND_DEDUCTIONS_API_LINKS.UPDATE(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async (payload: FieldValues) => {
				await kbFetch(BENEFITS_AND_DEDUCTIONS_API_LINKS.DELETE(id!, false), {
					method: 'DELETE',
					payload
				});
			},
			restore: async (payload: FieldValues) => {
				await kbFetch(BENEFITS_AND_DEDUCTIONS_API_LINKS.DELETE(id!, true), {
					method: 'DELETE',
					payload
				});
			}
		};
	};

	const handleNavigateToCreate = (): void => {
		handleRouting({
			targetUrl: BENEFITS_AND_DEDUCTIONS_ROUTES.CREATE,
			router
		});
	};

	const handleNavigateToEdit = ({item}: {item: IKbListCardItem}): void => {
		handleRouting({
			targetUrl: BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE.replace('[id]', item._id),
			router
		});
	};

	const handleDeleteOrRestore = async ({
		item,
		actionType
	}: {
		item: IKbListCardItem;
		actionType: string;
	}): Promise<void> => {
		try {
			setIsActionLoading(true);
			const actions = benefitsAndDeductionsActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const isRestoreAction = actionType === 'restore';
			const successMessageKey = isRestoreAction ? 'restore_value_success' : 'delete_value_success';

			await revalidateByBaseApiKeys({
				keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL]
			});

			showSuccessToast({
				message: t(successMessageKey, {value: item.name})
			});
		} finally {
			setIsActionLoading(false);
		}
	};

	return {
		benefitsAndDeductionsActions,
		handleNavigateToCreate,
		handleNavigateToEdit,
		handleDeleteOrRestore,
		isActionLoading
	};
};
