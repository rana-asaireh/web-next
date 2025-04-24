'use client';

import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useState} from 'react';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {Errors} from '@/core/models/error.class';
import useError from '@/core/hooks/use-error';
import {IUseUploadCv} from '@jobs/_lib/models/upload-cv-interface';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {showSuccessToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {removeEmptyFields} from '@/core/utils/other/form';
import {revalidateByExactMatchApiKeys} from '@/core/utils/swr';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {
	getUploadCvMainInformationSchema,
	getUploadCvMediaSchema,
	getUploadCvCertificateSchema
} from '@jobs/_lib/utils/upload-cv-schema';

const useUploadCv = ({
	jobId,
	t
}: {
	jobId: string;
	t: ITranslateFunction;
}): IUseUploadCv => {
	const [loading, setLoading] = useState(false);
	const [visibleFields, setVisibleFields] = useState<string[]>([]);
	const {error, setErrors, resetErrors} = useError();
	const uploadCvMainInformationSchema = getUploadCvMainInformationSchema({t});
	const uploadCvMediaSchema = getUploadCvMediaSchema({t});
	const uploadCvCertificateSchema = getUploadCvCertificateSchema({t});
	const handleSubmitUploadCvModal = async ({
		fieldData,
		jobTitle,
		close
	}: {
		fieldData: FieldValues;
		jobTitle: string;
		close: () => void;
	}) => {
		setLoading(true);
		resetErrors();
		try {
			removeEmptyFields({data: fieldData});
			const jobseekerData = fieldData?.jobseeker;
			const mobileNumber = jobseekerData?.mobileNumber;

			if (!mobileNumber) {
				delete jobseekerData?.mobileNumber;
			}

			const {newUser, jobseeker: jobseekerId} = await jbFetch<{
				newUser: boolean;
				jobseeker: string;
			}>(JOBS_API_LINKS.UPLOAD_CV, {
				method: 'POST',
				payload: {
					...fieldData,
					jobseeker: jobseekerData
				}
			});
			const toasterTitle = newUser
				? t('successfully_added')
				: t('successfully_applied');
			const toasterMessage = newUser
				? t('successfully_added_message', {
					jobTitle
				})
				: t('successfully_applied_message', {
					jobTitle
				});
			showSuccessToast({
				title: toasterTitle,
				message: toasterMessage,
				t
			});
			revalidateUploadCv({jobseekerId});
			close();
			setLoading(false);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const revalidateUploadCv = ({jobseekerId}: {jobseekerId: string}) => {
		revalidateJobList({
			keysToRevalidate: [JOBS_API_LINKS.JOBS_LIST]
		});
		revalidateByExactMatchApiKeys({
			keysToRevalidate: [
				`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}?jobPost=${jobId}`,
				`${JOBS_API_LINKS.GET_JOB_BY_ID}`.replace('{id}', jobId),
				`${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${jobseekerId}`
			],
			revalidate: true
		});
	};

	const handleCancelCVForm = async ({
		closeCertificateModal,
		deleteFileFromServer,
		methods
	}: {
		closeCertificateModal: () => void;
		deleteFileFromServer: ({ids}: {ids: string[]}) => Promise<void>;
		methods: UseFormReturn;
	}) => {
		const fileCv = methods.getValues('jobseeker.cv');
		const fileProfile = methods.getValues('jobseeker.profilePicture');
		if (fileProfile || fileCv) {
			const ids: string[] = [];
			if (fileCv) ids.push(fileCv);
			if (fileProfile) ids.push(fileProfile);
			await deleteFileFromServer({ids});
		}
		closeCertificateModal();
	};

	const getSchemaNames = ({schema}: {schema: InputSchema[]}) => {
		return schema?.flatMap((item) => item?.name);
	};
	const changeVisibleField = ({
		isOpenCertificateForm
	}: {
		isOpenCertificateForm: boolean;
	}) => {
		const baseSchema = [
			...getSchemaNames({schema: uploadCvMainInformationSchema}),
			...getSchemaNames({schema: uploadCvMediaSchema})
		];
		if (isOpenCertificateForm) {
			setVisibleFields([
				...baseSchema,
				...getSchemaNames({schema: uploadCvCertificateSchema})
			]);
		} else {
			setVisibleFields(baseSchema);
		}
	};

	return {
		loading,
		error,
		visibleFields,
		uploadCvMainInformationSchema,
		uploadCvMediaSchema,
		uploadCvCertificateSchema,
		handleSubmitUploadCvModal,
		handleCancelCVForm,
		changeVisibleField
	};
};

export default useUploadCv;
