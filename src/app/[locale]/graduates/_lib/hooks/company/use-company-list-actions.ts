import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {COMPANY_APIS} from '@graduates/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IUseCompanyListActionsReturn, ICompany} from '@graduates/_lib/models/company.interface';
import {useError} from '@bloovo/web-core/hooks';

/**
 * Hook for managing company actions like create, update, delete, and restore.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string used for revalidating the company list via SWR.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseCompanyListActionsReturn} An object containing the `onSubmit` async function and the `isSubmitting` boolean state.
 */
export const useCompanyListActions = ({
	queryString,
	closeModal
}: {
	queryString?: string;
	closeModal?: () => void;
}): IUseCompanyListActionsReturn => {
	const t = useTranslations('company');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors} = useError();

	const companyActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(COMPANY_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(COMPANY_APIS.UPDATE({companyId: payload._id}), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(COMPANY_APIS.DELETE({companyId: payload._id, isRestore: false}), {
					method: 'DELETE'
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(COMPANY_APIS.DELETE({companyId: payload._id, isRestore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => {
		setIsSubmitting(true);
		try {
			const actions = companyActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({actionType, company: formValue as ICompany})
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [COMPANY_APIS.SEARCH({queryString})]
			});

			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const getSuccessMessage = ({actionType, company}: {actionType: ActionType; company: ICompany}): string => {
		switch (actionType) {
			case 'create':
				return t('create_value_success', {value: company.name});
			case 'update':
				return t('update_value_success', {value: company.name});
			case 'delete':
				return t('delete_value_success', {value: company.name});
			case 'restore':
				return t('restore_value_success', {value: company.name});
			default:
				return '';
		}
	};

	return {
		onSubmit,
		isSubmitting
	};
};

export default useCompanyListActions;
