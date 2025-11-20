import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {useFaceToFaceInterviewActions} from './use-face-to-face-interview-actions';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useRouter} from 'next/navigation';
import {formatInputBuilderItemPayload} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useFaceToFaceInterviewForm = ({
	faceToFaceFieldData
}: {
	faceToFaceFieldData?: IInputBuilderData;
}): {
	isLoading: boolean;
	isUpdateMode: boolean;
	title: string;
	submitLabel: string;
	onSubmit: (data: IInputBuilderData) => Promise<void>;
} => {
	const t = useTranslations('face_to_face_interview');
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const isUpdateMode = !!faceToFaceFieldData;

	const {faceToFaceInterviewActions} = useFaceToFaceInterviewActions();

	const onSubmit = async (data: IInputBuilderData): Promise<void> => {
		setIsLoading(true);
		try {
			resetErrors();
			try {
				const {create, update} = faceToFaceInterviewActions({
					id: faceToFaceFieldData?._id
				});
				const payload = formatInputBuilderItemPayload({
					inputBuilderItem: data
				});
				await (faceToFaceFieldData ? update : create)(payload);

				showSuccessToast({
					message: faceToFaceFieldData
						? t('field_updated_successfully')
						: t('field_created_successfully')
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [
						FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_ALL
					],
					revalidate: true
				});
				handleRouting({
					router,
					targetUrl:
						INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.LIST
				});
			} catch (error) {
				setErrors(error as Error);
			}
		} finally {
			setIsLoading(false);
		}
	};

	const title = faceToFaceFieldData
		? t('update_field')
		: t('create_new_field');
	const submitLabel = isUpdateMode ? t('update') : t('create');

	return {
		isLoading,
		isUpdateMode,
		title,
		submitLabel,
		onSubmit
	};
};
