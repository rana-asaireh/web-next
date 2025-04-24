import {mutate} from 'swr';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {revalidateByExactMatchApiKeys} from '@core/utils/swr';
import {IJobApplication} from '@jobs/_lib/models/job-applications';
import {IStage} from '../models/stages.interface';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@/core/models/translation.interface';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';
import {ALL_APPLICATIONS_STAGE_NAME} from '../constants/constants';

export const revalidateApplication = ({
	applicationId
}: {
	applicationId: string;
}): void => {
	mutate(
		`${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
			'{id}',
			applicationId as string
		)
	);
};

export const revalidateApplicationsListByKey = ({
	stageId,
	jobPostId
}: {
	stageId: string;
	jobPostId: string;
}): void => {
	revalidateByExactMatchApiKeys({
		keysToRevalidate: [
			`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}?stage=${stageId}&jobPost=${jobPostId}`
		]
	});
};

export const revalidateApplicationsList = ({
	stageId,
	jobPostId
}: {
	stageId: string;
	jobPostId: string;
}): void => {
	mutate(
		`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}?stage=${stageId}&jobPost=${jobPostId}`
	);
	mutate(`${JOBS_API_LINKS.JOB_APPLICATIONS_LIST}?jobPost=${jobPostId}`);
};

export const getJobseekerIds = ({
	applications
}: {
	applications?: IJobApplication[];
}): string[] => {
	return (
		applications
			?.filter(({jobseeker}) => jobseeker?._id && !jobseeker.deleted)
			.map(({jobseeker}) => jobseeker._id) ?? []
	);
};

export const getStageName = ({
	stage,
	locale
}: {
	stage?: IStage;
	locale: LanguagesAbbreviations;
}): string => {
	return (
		stage?.stage?.translations?.[locale]?.name ||
		stage?.stage?.name ||
		' - '
	);
};

export const getAllApplicationsStage = ({
	t
}: {
	t: ITranslateFunction;
}): IJbStepperTab => {
	return {
		_id: ALL_APPLICATIONS_STAGE_NAME,
		label: t('all_applications'),
		count: 0
	};
};
