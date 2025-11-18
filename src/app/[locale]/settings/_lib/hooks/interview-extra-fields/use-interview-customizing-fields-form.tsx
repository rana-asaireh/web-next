import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {useInterviewCustomizingFieldsActions} from './use-interview-customizing-fields-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useRouter} from 'next/navigation';
import {formatInputBuilderItemPayload} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useInterviewCustomizingFieldsForm = ({
	customiziedFieldData
}: {
	customiziedFieldData?: IInputBuilderData;
}): {
	isLoading: boolean;
	isUpdateMode: boolean;
	title: string;
	submitLabel: string;
	onSubmit: (data: IInputBuilderData) => Promise<void>;
} => {
	const t = useTranslations('interview_customizing_fields');
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const isUpdateMode = !!customiziedFieldData;

	const {interviewCustomizingActions} =
		useInterviewCustomizingFieldsActions();

	const onSubmit = async (data: IInputBuilderData): Promise<void> => {
		setIsLoading(true);
		try {
			resetErrors();
			try {
				const {create, update} = interviewCustomizingActions({
					id: customiziedFieldData?._id
				});
				const payload = formatInputBuilderItemPayload({
					inputBuilderItem: data
				});
				await (customiziedFieldData ? update : create)(payload);

				showSuccessToast({
					message: customiziedFieldData
						? t('interview_extra_field_updated_successfully')
						: t('interview_extra_field_created_successfully')
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL
					],
					revalidate: true
				});
				handleRouting({
					router,
					targetUrl:
						INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS
				});
			} catch (error) {
				setErrors(error as Error);
			}
		} finally {
			setIsLoading(false);
		}
	};

	const title = customiziedFieldData
		? t('update_interview_extra_field')
		: t('create_new_interview_extra_field');
	const submitLabel = isUpdateMode ? t('update') : t('create');

	return {
		isLoading,
		isUpdateMode,
		title,
		submitLabel,
		onSubmit
	};
};
