import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {mutate} from 'swr';

export const revalidateJobTemplateList = async (): Promise<void> => {
	await revalidateByBaseApiKeys({
		keysToRevalidate: [`${JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}`]
	});
};
export const revalidateJobTemplateListAfterDelete = async (
	params?: string
): Promise<void> => {
	const queryParams = params ? '?' + params : '';
	await mutate(`${JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST}${queryParams}`);
};
