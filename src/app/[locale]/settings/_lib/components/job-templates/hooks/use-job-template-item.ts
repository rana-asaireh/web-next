import {useRouter, useSearchParams} from 'next/navigation';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useJobTemplates} from '@settings/_lib/components/job-templates/hooks/use-job-templates';

export const useJobTemplateItem = (): {
	onClickDeleteButton: ({
		actionType,
		templateId
	}: {
		actionType: string;
		templateId: string;
	}) => Promise<void>;
	onClickEditButton: ({templateId}: {templateId: string}) => void;
	onClickAddButton: () => void;
} => {
	const {deleteJobTemplate} = useJobTemplates();
	const router = useRouter();
	const searchParams = useSearchParams();
	const onClickEditButton = ({templateId}: {templateId: string}): void => {
		router.push(
			JOB_TEMPLATE_SETTINGS_ROUTES.EDIT_JOB_TEMPLATE.replace(
				'[jobTemplateId]',
				templateId
			)
		);
	};

	const getParamsToRevalidate = (): string => {
		return new URLSearchParams(
			Object.fromEntries(searchParams.entries())
		).toString();
	};

	const onClickDeleteButton = async ({
		actionType,
		templateId
	}: {
		actionType: string;
		templateId: string;
	}): Promise<void> => {
		const restore = actionType != 'delete';
		await deleteJobTemplate({
			templateId,
			params: getParamsToRevalidate(),
			restore
		});
	};
	const onClickAddButton = () => {
		router.push(JOB_TEMPLATE_SETTINGS_ROUTES.ADD_JOB_TEMPLATE);
	};

	return {
		onClickDeleteButton,
		onClickEditButton,
		onClickAddButton
	};
};
