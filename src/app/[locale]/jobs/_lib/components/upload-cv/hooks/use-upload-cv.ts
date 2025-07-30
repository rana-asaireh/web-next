'use client';

import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useState} from 'react';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IUseUploadCv} from '@jobs/_lib/models/upload-cv-interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {
	getUploadCvMainInformationSchema,
	getUploadCvMediaSchema
} from '@jobs/_lib/utils/upload-cv-schema';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {
	removeEmptyFields,
	kbFetch,
	showSuccessToast
} from '@bloovo/web-core/utils';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';

const useUploadCv = ({
	jobId,
	t
}: {
	jobId: string;
	t: ITranslateFunction;
}): IUseUploadCv => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const {lookupType} = useUserLookupType();
	const uploadCvMainInformationSchema = getUploadCvMainInformationSchema({
		t,
		lookupType
	});
	const uploadCvMediaSchema = getUploadCvMediaSchema({t});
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

			const {newUser, jobseeker: jobseekerId} = await kbFetch<{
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
		revalidateByBaseApiKeys({
			keysToRevalidate: [
				`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}`,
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

	return {
		loading,
		error,
		uploadCvMainInformationSchema,
		uploadCvMediaSchema,
		handleSubmitUploadCvModal,
		handleCancelCVForm
	};
};

export default useUploadCv;
