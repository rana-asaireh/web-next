import {useTranslations} from 'next-intl';
import {getUploadCvSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useDisclosure} from '@mantine/hooks';
import {IUploadCvData, IUploadCvReturn} from '@agency/_lib/models/agency-shared-jobs.interface';
import {kbFetch} from '@bloovo/web-core/utils';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useEffect} from 'react';
import {useError} from '@bloovo/web-core/hooks';

export const useUploadCv = ({jobPostId}: {jobPostId?: string}): IUploadCvReturn => {
	const t = useTranslations('agency');
	const [isUploadCvModalOpened, {open: openUploadCvModal, close: closeUploadCvModal}] = useDisclosure(false);
	const {error, setErrors, resetErrors} = useError();
	const inputSchema = getUploadCvSchema({t});
	const methods = useZodForm<IUploadCvData>({
		inputSchema
	});
	useEffect(() => {
		return () => {
			methods.reset({});
			resetErrors();
		};
	}, [isUploadCvModalOpened]);

	const onSubmit = async (values: IUploadCvData): Promise<void> => {
		resetErrors();
		try {
			const payload = {
				...values,
				job_post: jobPostId,
				cvs: [
					{
						file: values.cv_link,
						default: true
					}
				]
			};
			await kbFetch(AGENCY_APIS.ADD_CANDIDATE, {
				method: 'POST',
				payload
			});
			closeUploadCvModal();
		} catch (error) {
			setErrors(error as Error);
		}
	};

	return {
		methods,
		inputSchema,
		onSubmit,
		isUploadCvModalOpened,
		openUploadCvModal,
		closeUploadCvModal,
		error
	};
};
