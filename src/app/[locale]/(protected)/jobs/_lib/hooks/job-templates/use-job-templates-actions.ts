import {useTransition} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {
	IJobTemplatesActionsProps,
	IJobTemplatesActionsReturns
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';

export const useJobTemplatesActions = ({closeModal}: IJobTemplatesActionsProps): IJobTemplatesActionsReturns => {
	const t = useTranslations('job_templates');
	const [isSubmittingJobTemplates, setIsSubmittingJobTemplates] = useTransition();
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const {setErrors} = useError();

	const jobTemplatesActions = () => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(JOB_TEMPLATES_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({_id, ...payload}: FieldValues) => {
				await kbFetch(JOB_TEMPLATES_APIS.UPDATE(_id!), {
					method: 'PUT',
					payload
				});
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
	// will handle actionType as ActionsType when implement create and update actions
	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => {
		setIsSubmittingJobTemplates(async () => {
			try {
				const actions = jobTemplatesActions();

				await actions[actionType](formValue);

				showSuccessToast({
					message: successMessageMap[actionType](formValue.title)
				});

				if (['update', 'create'].includes(actionType)) {
					await revalidateByBaseApiKeys({
						keysToRevalidate: [`${JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}?`],
						revalidate: true
					});

					redirectToPreviousRoute({
						defaultRoute: getRouteWithLocale({
							route: JOB_TEMPLATES_ROUTES.JOB_TEMPLATES
						})
					});
					await revalidateByBaseApiKeys({
						keysToRevalidate: [
							actionType === 'create'
								? JOB_TEMPLATES_APIS.JOB_CODE_SUGGESTIONS
								: JOB_TEMPLATES_APIS.GET_BY_ID(formValue._id)
						]
					});
				} else if (['delete', 'restore'].includes(actionType)) {
					await revalidateByBaseApiKeys({
						keysToRevalidate: [JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST]
					});
				}
				closeModal?.();
			} catch (error) {
				setErrors(error as Errors);
			}
		});
	};

	const successMessageMap: Record<ActionType, (name: string) => string> = {
		create: (name) => t('job_templates_created_successfully', {name}),
		update: (name) => t('job_templates_updated_successfully', {name}),
		delete: (name) => t('job_template_deleted_successfully', {name}),
		restore: (name) => t('job_template_restored_successfully', {name})
	};

	return {
		onSubmit,
		isSubmittingJobTemplates
	};
};

export default useJobTemplatesActions;
