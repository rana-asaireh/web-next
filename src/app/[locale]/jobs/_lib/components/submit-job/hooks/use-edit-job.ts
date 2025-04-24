import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {FieldValues} from 'react-hook-form';
import {IJobSubmitResponse} from '@jobs/_lib/models/job-submit.type';
import {getJobStatusId} from '@jobs/_lib/utils/job-submit';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {revalidateJobList} from '../utils/submit-job-utils';
import useJbFetch from '@hooks/use-jb-fetch';
import {removeEmptyFields} from '@/core/utils/other/form';
import {useToggle} from '@mantine/hooks';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {IUseEditJobInterface} from '../models/use-edit-job.interface';

export const useEditJob = ({
	params
}: {
	params: {[key: string]: string};
}): IUseEditJobInterface => {
	const [ignoredValidation, setIgnoredValidation] = useState<string[]>([]);
	const [preserveValidations, setPreserveValidations] = useState<string[]>(
		[]
	);
	const [selectedDataToView, toggleSelectedDataToView] = useToggle([
		'Published',
		'Draft'
	] as const);

	const {data, error: getFormValueError} = useJbFetch<{
		data: IJobSubmitResponse;
	}>({url: JOBS_API_LINKS.EDIT_JOB.replace('{id}', params?.jobId)});

	const {
		data: unsavedChangesData,
		error: getUnsavedChangesError,
		isLoading
	} = useJbFetch<IJobSubmitResponse>({
		url: JOBS_API_LINKS.GET_UNSAVED_CHANGES_DATA.replace(
			'{id}',
			params?.jobId
		),
		shouldHitApi: selectedDataToView === JOB_STATUS.DRAFT
	});
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const handleEditJob = async ({
		data,
		jobStatus,
		statusName,
		router,
		jobPostId
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
		jobPostId: string;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			removeEmptyFields({data: data});
			const status = getJobStatusId({jobStatus, statusName});
			await jbFetch(
				JOBS_API_LINKS.EDIT_PUBLISH_JOB.replace(
					'{jobPostId}',
					jobPostId
				),
				{
					method: 'PATCH',
					payload: {...data, jobStatus: status}
				}
			);
			revalidateJobList({
				router,
				keysToRevalidate: [
					JOBS_API_LINKS.JOBS_LIST,
					JOBS_API_LINKS.EDIT_JOB.replace('{id}', params?.jobId)
				]
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const handleDraftJob = async ({
		jobStatus,
		statusName,
		router,
		data,
		jobPostId
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
		jobPostId: string;
	}) => {
		resetErrors();
		setLoading(true);
		try {
			removeEmptyFields({data});

			const status = getJobStatusId({jobStatus, statusName});
			await jbFetch(
				JOBS_API_LINKS.EDIT_DRAFT_JOB.replace('{jobPostId}', jobPostId),
				{
					method: 'PATCH',
					payload: {...data, jobStatus: status}
				}
			);

			revalidateJobList({
				router,
				keysToRevalidate: [
					JOBS_API_LINKS.JOBS_LIST,
					JOBS_API_LINKS.EDIT_JOB.replace('{id}', params?.jobId),
					JOBS_API_LINKS.GET_UNSAVED_CHANGES_DATA.replace(
						'{id}',
						params?.jobId
					)
				]
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const setValidationBasedOnDirtyValue = ({
		isStartDateDirty,
		submitType = 'submit',
		startDate
	}: {
		isStartDateDirty: boolean;
		submitType?: string;
		startDate?: string | Date;
	}) => {
		const ignoresRules: string[] = [];
		const fields: string[] = [];

		if (!isStartDateDirty && startDate) {
			ignoresRules.push('minDate', 'dateEarlierThan', 'dateLaterThan');
			fields.push(
				'jobInformation.joiningDate',
				'jobInformation.expiryDate'
			);
		}

		if (submitType === 'draft') {
			ignoresRules.push('required');
			fields.push('jobInformation.jobTitle');
		}

		setPreserveValidations(fields);
		setIgnoredValidation(ignoresRules);
	};

	return {
		loading: isLoading || loading,
		error: error || getFormValueError || getUnsavedChangesError,
		data,
		unsavedChangesData,
		ignoredValidation,
		selectedDataToView,
		preserveValidations,
		toggleSelectedDataToView,
		handleEditJob,
		handleDraftJob,
		setValidationBasedOnDirtyValue
	};
};
