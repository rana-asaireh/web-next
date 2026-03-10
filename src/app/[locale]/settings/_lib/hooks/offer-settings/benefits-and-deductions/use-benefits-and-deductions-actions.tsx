import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseBenefitsAndDeductionsActionsReturn} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BenefitsAndDeductionsActionType} from '@settings/_lib/models/benefits-and-deductions.types';
import {useError} from '@bloovo/web-core/hooks';

export const useBenefitsAndDeductionsActions = (): IUseBenefitsAndDeductionsActionsReturn => {
	const router = useRouter();
	const t = useTranslations('benefits_and_deductions');
	const {setErrors, resetErrors} = useError();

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
			},
			copy: async ({benefit_id, ...payload}: FieldValues) => {
				await kbFetch(BENEFITS_AND_DEDUCTIONS_API_LINKS.COPY(benefit_id), {
					method: 'POST',
					payload
				});
			}
		};
	};

	const handleNavigateToEdit = ({item}: {item: IKbListCardItem}): void => {
		handleRouting({
			targetUrl: BENEFITS_AND_DEDUCTIONS_ROUTES.UPDATE.replace('[id]', item._id),
			router
		});
	};

	const handleDeleteOrRestore = async ({item, actionType}: {item: IKbListCardItem; actionType: string}) => {
		await onSubmit({
			payload: item,
			actionType: actionType as BenefitsAndDeductionsActionType
		});
	};

	const successMessageMap: Record<BenefitsAndDeductionsActionType, (name: string) => string> = {
		create: () => t('benefit_created_successfully'),
		update: () => t('benefit_updated_successfully'),
		delete: (name) => t('delete_value_success', {name}),
		restore: (name) => t('restore_value_success', {name}),
		copy: () => t('benefit_copied_successfully')
	};

	const onSubmit = async ({
		payload,
		actionType,
		onSuccess
	}: {
		payload: FieldValues | IKbListCardItem;
		actionType: BenefitsAndDeductionsActionType;
		onSuccess?: () => Promise<void>;
	}): Promise<void> => {
		try {
			resetErrors();
			const actions = benefitsAndDeductionsActions({id: payload['_id']});
			await actions[actionType](payload);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL],
				revalidate: ['create', 'update'].includes(actionType)
			});

			showSuccessToast({
				message: successMessageMap[actionType](payload?.name)
			});

			await onSuccess?.();
		} catch (e) {
			setErrors(e as Error);
		}
	};

	return {
		benefitsAndDeductionsActions,
		handleNavigateToEdit,
		handleDeleteOrRestore,
		onSubmit,
		setErrors,
		successMessageMap
	};
};
