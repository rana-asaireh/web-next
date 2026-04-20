import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IUseAgencyListActionsReturn, AgencyActionType, IAgency} from '@agency/_lib/models/agency.interface';
import {useError} from '@bloovo/web-core/hooks';
import {useRouter} from 'next/navigation';

/**
 * Hook for managing agency actions like create, update, delete, and restore.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string used for revalidating the agency list via SWR.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseAgencyListActionsReturn} An object containing the `onSubmit` async function and the `isSubmitting` boolean state.
 */
export const useAgencyListActions = ({
	queryString,
	closeModal
}: {
	queryString?: string;
	closeModal?: () => void;
}): IUseAgencyListActionsReturn => {
	const t = useTranslations('agency');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const router = useRouter();
	const {setErrors} = useError();

	const agencyActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.UPDATE({agencyId: payload._id}), {
					method: 'PUT',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [AGENCY_APIS.GET_BY_ID({agencyId: payload._id})]
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.DELETE({agencyId: payload._id, isRestore: false}), {
					method: 'DELETE'
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.DELETE({agencyId: payload._id, isRestore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const onSubmit = async ({
		formValue,
		actionType,
		fromDetails
	}: {
		formValue: FieldValues;
		actionType: AgencyActionType;
		fromDetails?: boolean;
	}) => {
		setIsSubmitting(true);
		try {
			const actions = agencyActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({actionType, agency: formValue as IAgency})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [AGENCY_APIS.SEARCH({queryString})],
				revalidate: fromDetails || undefined
			});
			if (fromDetails && actionType === 'delete') {
				router.back();
			}
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const getSuccessMessage = ({actionType, agency}: {actionType: AgencyActionType; agency: IAgency}): string => {
		switch (actionType) {
			case 'create':
				return t('create_value_success', {value: agency.name});
			case 'update':
				return t('update_value_success', {value: agency.name});
			case 'delete':
				return t('delete_value_success', {value: agency.name});
			case 'restore':
				return t('restore_value_success', {value: agency.name});
			default:
				return '';
		}
	};

	return {
		onSubmit,
		isSubmitting
	};
};

export default useAgencyListActions;
