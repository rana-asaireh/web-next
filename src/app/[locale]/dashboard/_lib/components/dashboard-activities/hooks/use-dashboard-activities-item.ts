import {useLogsDetails} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/hooks/use-logs-details';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const useDashboardActivitiesItem = ({
	activity,
	t,
	locale
}: {
	activity: IDashboardActivity;
	t: ITranslateFunction;
	locale: string;
}): {
	getActionText: () => string;
	getTranslatedComment: (part: string) => string;
} => {
	const activityLog = activity?.log;
	const {job_application, stage, createdBy} = activity || {};
	const {job_post, jobseeker} = job_application || {};
	const {getActionText} = useLogsDetails({
		log: activityLog
			? {
					...activityLog,
					action: activityLog.action?.replace('talent_acquisition.', '')
				}
			: undefined,
		jobTitle: job_post?.basic_details?.title,
		fullName: jobseeker?.fullName,
		companyName: createdBy?.companyName,
		t
	});

	// Contextual values for translations (parameters)
	const values = {
		candidate_name: jobseeker?.fullName || '',
		job_title:
			job_post?.translations?.[job_post?.translations?.[locale.toUpperCase()] ? locale.toUpperCase() : 'EN']
				?.title ||
			job_post?.basic_details?.title ||
			'',
		stageName: t(stage?.name?.toLowerCase() || '', {
			defaultValue: stage?.name || ''
		}),
		createdBy: createdBy?.fullName || createdBy?.companyName || ''
	};

	const getTranslatedComment = (part: string) => {
		const cleanPart = part.replace('talent_acquisition.', '').toLowerCase();

		return t(cleanPart, {
			...values,
			defaultValue: part.replace('talent_acquisition.', '')
		});
	};

	return {
		getActionText,
		getTranslatedComment
	};
};
