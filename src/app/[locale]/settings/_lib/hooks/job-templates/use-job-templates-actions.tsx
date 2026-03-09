import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {useError} from '@bloovo/web-core/hooks';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {IJobTemplatesActionsProps, IJobTemplatesActionsReturns} from '@settings/_lib/models/job-templates.interface';

export const useJobTemplatesActions = ({
	queryString,
	closeModal
}: IJobTemplatesActionsProps): IJobTemplatesActionsReturns => {
	const t = useTranslations('job_templates');
	const [isSubmittingJobTemplates, setIsSubmittingJobTemplates] = useState(false);
	const {setErrors} = useError();

	const jobTemplatesActions = () => {
		return {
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
			},
			create: async () => {
				/*  add logic to create here */
			},
			update: async () => {
				/*  add logic to update here */
			}
		};
	};
	// will handle actionType as ActionsType when implement create and update actions
	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionsType}) => {
		setIsSubmittingJobTemplates(true);
		try {
			const actions = jobTemplatesActions();
			await actions[actionType](formValue);
			showSuccessToast({
				message: successMessageMap[actionType](formValue.title)
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}?${queryString}`]
			});
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmittingJobTemplates(false);
		}
	};

	const successMessageMap: Record<ActionsType, (name: string) => string> = {
		create: (name) => t('job_templates_created_successfully', {name}),
		update: (name) => t('job_templates_update_successfully', {name}),
		delete: (name) => t('job_template_deleted_successfully', {name}),
		restore: (name) => t('job_template_restored_successfully', {name})
	};

	return {
		onSubmit,
		isSubmittingJobTemplates
	};
};

export default useJobTemplatesActions;
