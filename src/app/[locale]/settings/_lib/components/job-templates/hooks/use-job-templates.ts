import useError from '@/core/hooks/use-error';
import {Errors} from '@/core/models/error.class';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useRouter} from 'next/navigation';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {
	revalidateJobTemplateList,
	revalidateJobTemplateListAfterDelete
} from '@settings/_lib/utils/job-templates';
import {IUseJobTemplate} from '../models/job-templates-interface';
import {ISingleErrorMessage} from '@/core/models/error.interface';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@/core/utils/notifications';

export const useJobTemplates = (): IUseJobTemplate => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();
	const t = useTranslations('jobs');
	const addJobTemplate = async (data: FieldValues): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await jbFetch(JOB_TEMPLATES_LINKS.CREATE_JOB_TEMPLATE, {
				method: 'POST',
				payload: {...data}
			});
			await revalidateJobTemplateList();
			showSuccessToast({
				title: t('added_successfully'),
				message: t('added_successfully_message')
			});
			router.push(`${JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES}`);
		} catch (error) {
			setErrors(error as Errors | ISingleErrorMessage);
			setLoading(false);
		}
	};

	const deleteJobTemplate = async ({
		templateId,
		params,
		restore = false
	}: {
		templateId: string;
		params?: string;
		restore: boolean;
	}): Promise<void> => {
		try {
			await jbFetch(
				`${JOB_TEMPLATES_LINKS.DELETE_JOB_TEMPLATE(templateId)}?restore=${restore}`,
				{
					method: 'DELETE'
				}
			);
			showDeletedSuccessToast({restore});
			await revalidateJobTemplateListAfterDelete(params);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const editJobTemplate = async ({
		jobTemplateId,
		data
	}: {
		jobTemplateId: string;
		data: FieldValues;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await jbFetch(
				JOB_TEMPLATES_LINKS.UPDATE_JOB_TEMPLATE(jobTemplateId),
				{
					method: 'PUT',
					payload: {...data}
				}
			);
			await revalidateJobTemplateList();
			showSuccessToast({
				title: t('updated_successfully'),
				message: t('updated_successfully_message')
			});
			router.push(`${JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES}`);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};
	const showDeletedSuccessToast = ({
		restore = false
	}: {
		restore?: boolean;
	}) => {
		const title = restore
			? t('restored_successfully')
			: t('deleted_successfully');
		const message = restore
			? t('restored_successfully_message')
			: t('deleted_successfully_message');
		showSuccessToast({
			title,
			message
		});
	};

	return {
		loading,
		error,
		addJobTemplate,
		editJobTemplate,
		deleteJobTemplate
	};
};
