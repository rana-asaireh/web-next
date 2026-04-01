import {useTransition} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useError} from '@bloovo/web-core/hooks';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

/**
 * Hook for managing agency employee actions like create, update, delete, and restore.
 * @param   options - The hook's configuration options.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseAgencyEmployeeListActionsReturn} An object containing the `onSubmit` async function and the `isSubmitting` boolean state.
 */
export const useSharedDocumentsActions = ({
	closeModal
}: {
	closeModal?: () => void;
}): {
	isSubmitting: boolean;
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
} => {
	const t = useTranslations('agency');
	const [isSubmitting, setIsSubmitting] = useTransition();

	const {setErrors} = useError();

	const documentsActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.CREATE_SHARED_DOCUMENT, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_APIS.UPDATE_SHARED_DOCUMENT({documentId: payload._id}), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					AGENCY_APIS.DELETE_SHARED_DOCUMENT({
						agencyId: payload?.agencyId,
						documentId: payload._id
					}),
					{
						method: 'DELETE'
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					AGENCY_APIS.DELETE_SHARED_DOCUMENT({
						agencyId: payload?.agencyId,
						documentId: payload._id
					}),
					{
						method: 'DELETE'
					}
				);
			}
		};
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => {
		setIsSubmitting(async () => {
			try {
				const actions = documentsActions();

				await actions[actionType](formValue);

				showSuccessToast({
					message: getSuccessMessage({actionType, document: formValue})
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						`${AGENCY_APIS.GET_SHARED_DOCUMENTS({agencyId: formValue?.agencyId || formValue?.agency})}`
					]
				});
				if (actionType !== 'delete') closeModal?.();
			} catch (error) {
				setErrors(error as Errors);
			}
		});
	};

	const getSuccessMessage = ({actionType, document}: {actionType: ActionType; document: FieldValues}): string => {
		const messages: Record<ActionType, string> = {
			create: t('create_document_success', {value: document.file_name}),
			update: t('update_document_success', {value: document.file_name}),
			delete: t('delete_document_success', {value: document.file_name}),
			restore: t('restore_value_success', {value: document.file_name})
		};

		return messages[actionType] || '';
	};

	return {
		onSubmit,
		isSubmitting
	};
};
