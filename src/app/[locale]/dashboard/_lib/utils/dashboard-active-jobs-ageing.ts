import {IDashboardJobBreakdown} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const getDashboardActiveJobsAgeingValues = ({
	activeJobsAgeing
}: {
	activeJobsAgeing?: IDashboardJobBreakdown['active_jobs_ageing'];
}): number[] | undefined => {
	// The API response wraps buckets inside another active_jobs_ageing object
	const activeJobsAgeingData =
		(
			activeJobsAgeing as unknown as {
				active_jobs_ageing?: IDashboardJobBreakdown['active_jobs_ageing'];
			}
		)?.active_jobs_ageing || activeJobsAgeing;

	const buckets = activeJobsAgeingData?.buckets;

	return buckets ? buckets.map((bucket) => bucket.doc_count) : undefined;
};
