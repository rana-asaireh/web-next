import {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLocale, useTranslations} from 'next-intl';
import {InputSchema} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';
import {getJobTemplatesDownloadSchema} from '@settings/_lib/utils/job-templates/job-templates-schema';
import {IDownloadJobTemplatesForm} from '@jobs/_lib/models/job-templates/job-templates-interface';

export const useDownloadJobTemplates = ({
	isDownloadModalOpened
}: {
	isDownloadModalOpened: boolean;
}): {
	methods: UseFormReturn<IDownloadJobTemplatesForm>;
	inputSchema: InputSchema[];
} => {
	const locale = useLocale();
	const t = useTranslations('job_templates');

	const inputSchema = getJobTemplatesDownloadSchema({t, locale});
	const methods = useZodForm<IDownloadJobTemplatesForm>({inputSchema, defaultValues: {orgStructureId: ''}});
	useEffect(() => {
		methods.reset();
	}, [isDownloadModalOpened]);

	return {
		methods,
		inputSchema
	};
};
