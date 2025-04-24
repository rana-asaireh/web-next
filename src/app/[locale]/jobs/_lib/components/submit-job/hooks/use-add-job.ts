import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {FieldValues} from 'react-hook-form';
import {getJobStatusId} from '@jobs/_lib/utils/job-submit';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';

import {
	revalidateJobList,
	submitCreateDraftRequest
} from '../utils/submit-job-utils';
import {removeEmptyFields} from '@core/utils/other/form';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';

export const useAddJob = (): {
	loading: boolean;
	error: Errors | null;
	handleAddJob: ({
		data,
		jobStatus,
		statusName,
		router
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
	}) => Promise<void>;
	handleDraftJob: ({
		data,
		jobStatus,
		statusName,
		router
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
	}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const handleAddJob = async ({
		data,
		jobStatus,
		statusName,
		router
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const status = getJobStatusId({jobStatus, statusName});
			await jbFetch(JOBS_API_LINKS.CREATE_PUBLISH_JOB, {
				method: 'POST',
				payload: {...data, jobStatus: status}
			});
			revalidateJobList({
				router,
				keysToRevalidate: [JOBS_API_LINKS.JOBS_LIST]
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const handleDraftJob = async ({
		jobStatus,
		data,
		statusName,
		router
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
	}) => {
		resetErrors();
		setLoading(true);
		try {
			removeEmptyFields({data});
			const status = getJobStatusId({jobStatus, statusName});
			await submitCreateDraftRequest({
				data,
				status
			});
			revalidateJobList({
				router,
				keysToRevalidate: [JOBS_API_LINKS.JOBS_LIST]
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		handleAddJob,
		handleDraftJob
	};
};
