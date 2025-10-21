import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useEffect, useState} from 'react';
import {
	kbFetch,
	prepareFormData,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getInputSchemaBannedCandidateForm} from '@settings/_lib/utils/banned-candidates-schema';
import {BANNED_CANDIDATES_API} from '@settings/_lib/constants/api';
import {
	IBannedCandidateForm,
	IBannedCandidateListItem
} from '@settings/_lib/models/banned-candidates-interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useBannedCandidateForm = ({
	initialValues,
	closeModal
}: {
	initialValues?: IBannedCandidateListItem;
	closeModal: () => void;
}): IBannedCandidateForm => {
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('banned_candidate');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const inputSchema = getInputSchemaBannedCandidateForm({t});
	const title = initialValues
		? t('edit_banned_candidate')
		: t('add_new_banned_candidate');
	const submitLabel = initialValues
		? t('save_changes')
		: t('add_banned_candidate');
	const methods = useZodForm<IBannedCandidateListItem>({
		inputSchema
	});
	useEffect(() => {
		if (initialValues) {
			prepareFormData(initialValues, local, '');
			methods.reset(initialValues);
			methods.clearErrors();
		} else {
			methods.reset({});
		}
	}, [initialValues, local, methods, closeModal]);
	const bannedCandidateActions = ({candidateId}: {candidateId?: string}) => {
		return {
			create: async ({...payload}: IBannedCandidateListItem) => {
				await kbFetch(
					BANNED_CANDIDATES_API.CREATE_BANNED_CANDIDATES_ITEM,
					{
						method: 'POST',
						payload
					}
				);
			},
			update: async ({...payload}: IBannedCandidateListItem) => {
				await kbFetch(
					BANNED_CANDIDATES_API.UPDATE_BANNED_CANDIDATES_ITEM({
						candidateId
					}),
					{
						method: 'PATCH',
						payload
					}
				);
			}
		};
	};
	const onSubmit = async (values: IBannedCandidateListItem) => {
		setIsSubmitting(true);
		const isUpdateMode = !!initialValues;
		try {
			const actions = bannedCandidateActions({
				candidateId: initialValues?._id
			});
			const actionType = isUpdateMode ? 'update' : 'create';

			const payload = {
				_id: values._id,
				reason: values.reason,

				candidate_id: values.candidate_id
			} as IBannedCandidateListItem;
			if (values?.end_date) {
				const parsedDate = new Date(`${values.end_date}`);
				payload.end_date = parsedDate.toISOString().split('T')[0];
			}
			await actions[actionType](payload);

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'banned_updated_successfully'
						: 'reminders_created_successfully'
				)
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${BANNED_CANDIDATES_API.GET_BANNED_CANDIDATES_LIST}`
				]
			});
			closeModal();
		} catch (error) {
			//TODO : show the sub errors if exists in the response
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		methods,
		inputSchema,
		title,
		submitLabel,
		onSubmit,
		isSubmitting
	};
};
