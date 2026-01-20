import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {JOB_TEMPLATES_APIS, USERS_GROUP_APIS} from '@users/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {useError} from '@bloovo/web-core/hooks';
import {IJobTemplatesActionsProps, IJobTemplatesActionsReturns} from '@users/_lib/models/job-templates.interface';

export const useJobTemplatesActions = ({
	queryString,
	closeModal
}: IJobTemplatesActionsProps): IJobTemplatesActionsReturns => {
	const t = useTranslations('users_group');
	const [isSubmittingJobTemplates, setIsSubmittingJobTemplates] = useState(false);
	const {setErrors} = useError();

	const jobTemplatesActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(USERS_GROUP_APIS.CREATE_USERS_GROUP, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(
					USERS_GROUP_APIS.UPDATE_USERS_GROUP({
						userId: payload._id
					}),
					{
						method: 'PUT',
						payload
					}
				);
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					JOB_TEMPLATES_APIS.DELETE_JOB_TEMPLATES_LIST({
						jobTemplateId: payload._id,
						isRestore: false
					}),
					{
						method: 'DELETE'
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					JOB_TEMPLATES_APIS.DELETE_JOB_TEMPLATES_LIST({
						jobTemplateId: payload._id,
						isRestore: true
					}),
					{
						method: 'DELETE'
					}
				);
			}
		};
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => {
		setIsSubmittingJobTemplates(true);
		try {
			const actions = jobTemplatesActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					groupName: formValue.title
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}?${queryString}`]
			});
			// optional because on edit/delete theres inner modal in webcore
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmittingJobTemplates(false);
		}
	};

	const getSuccessMessage = ({actionType, groupName}: {actionType: ActionsType; groupName: string}): string => {
		switch (actionType) {
			case 'create':
				return t('users_group_created_successfully', {groupName});
			case 'update':
				return t('users_group_updated_successfully', {groupName});
			case 'delete':
				return t('users_group_deleted_successfully', {groupName});
			case 'restore':
				return t('users_group_restored_successfully', {groupName});
		}
	};

	return {
		onSubmit,
		isSubmittingJobTemplates
	};
};

export default useJobTemplatesActions;
