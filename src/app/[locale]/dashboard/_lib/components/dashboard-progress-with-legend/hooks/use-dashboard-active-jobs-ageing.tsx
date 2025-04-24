import {IJobsAgeing} from '@locale/dashboard/_lib/models/dashboard-jobs-breakdown.interface';
import {ACTIVE_JOBS_AGEING} from '@locale/dashboard/_lib/constants/constants';

export const useDashboardActiveJobsAgeing = (): {
	legendLabels: string[];

	getValues: ({
		jobsAgeing
	}: {
		jobsAgeing?: IJobsAgeing;
	}) => number[] | undefined;
} => {
	const getValues = ({
		jobsAgeing
	}: {
		jobsAgeing?: IJobsAgeing;
	}): number[] | undefined => {
		return jobsAgeing
			? [
				jobsAgeing?.fromTenDays,
				jobsAgeing?.fromTwentyDays,
				jobsAgeing?.fromThirtyDays,
				jobsAgeing?.olderThanThirtyDays
			]
			: undefined;
	};

	const legendLabels = [
		ACTIVE_JOBS_AGEING.ZERO_TO_TEN,
		ACTIVE_JOBS_AGEING.ELEVEN_TO_TWENTY,
		ACTIVE_JOBS_AGEING.TWENTY_ONE_TO_THIRTY,
		ACTIVE_JOBS_AGEING.THIRTY_PLUS
	];

	return {
		legendLabels,
		getValues
	};
};
