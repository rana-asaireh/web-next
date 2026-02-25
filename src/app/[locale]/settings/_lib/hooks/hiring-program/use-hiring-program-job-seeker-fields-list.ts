import {JOBSEEKER_FORM_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IJobseekerField, IJobseekerFieldsList} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

export const useHiringProgramJobSeekerFieldsList = (): {jobseekerFields: IJobseekerField[]} => {
	const {data: jobSeekerFieldsData} = useKbFetch<IJobseekerFieldsList>({
		url: JOBSEEKER_FORM_FIELDS_API_LINKS.GET_ALL
	});
	const jobseekerFields = jobSeekerFieldsData?.docs || [];

	return {
		jobseekerFields
	};
};
