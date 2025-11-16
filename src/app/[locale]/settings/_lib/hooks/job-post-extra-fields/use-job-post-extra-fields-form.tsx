import {useState} from 'react';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {useJobPostExtraFieldsActions} from './use-job-post-extra-fields-actions';
import {formatInputBuilderItemPayload} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {JOB_EXTRA_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';

export const useJobPostExtraFieldsForm = ({
	extraFieldData
}: {
	extraFieldData?: IInputBuilderData;
}): {
	isLoading: boolean;
	isUpdateMode: boolean;
	title: string;
	submitLabel: string;
	onSubmit: (data: IInputBuilderData) => Promise<void>;
} => {
	const t = useTranslations('job_post_extra_fields');
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const isUpdateMode = !!extraFieldData;

	const {jobPostExtraFieldsActions} = useJobPostExtraFieldsActions();

	const onSubmit = async (data: IInputBuilderData): Promise<void> => {
		setIsLoading(true);
		try {
			resetErrors();
			try {
				const {create, update} = jobPostExtraFieldsActions({
					id: extraFieldData?._id
				});
				const payload = formatInputBuilderItemPayload({
					inputBuilderItem: data
				});
				await (extraFieldData ? update : create)(payload);

				showSuccessToast({
					message: extraFieldData
						? t('job_post_extra_field_updated_successfully')
						: t('job_post_extra_field_created_successfully')
				});

				// Revalidate data
				await revalidateByBaseApiKeys({
					keysToRevalidate: [JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL],
					revalidate: true
				});

				handleRouting({
					router,
					targetUrl: JOB_EXTRA_FIELDS_ROUTES.LIST_JOB_EXTRA_FIELDS
				});
			} catch (error) {
				setErrors(error as Error);
			}
		} finally {
			setIsLoading(false);
		}
	};

	const title = extraFieldData
		? t('update_job_post_extra_field')
		: t('create_new_job_post_extra_field');
	const submitLabel = isUpdateMode ? t('update') : t('create');

	return {
		isLoading,
		isUpdateMode,
		title,
		submitLabel,
		onSubmit
	};
};
