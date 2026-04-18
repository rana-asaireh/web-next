import {getFieldTranslation} from '@bloovo/web-core/utils';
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
}): {getActionText: () => string | undefined; getTranslatedComment: (part: string) => string} => {
	const activityLog = activity?.log;
	const {job_application, stage, createdBy, comments} = activity || {};
	const {job_post, jobseeker} = job_application || {};

	// Contextual values for translations (parameters)
	const rawStageName = getFieldTranslation({field: stage, locale: locale.toUpperCase()}) || '';

	const stageName =
		rawStageName.includes(' ') || !rawStageName
			? rawStageName
			: t(rawStageName.toLowerCase(), {
					defaultValue: rawStageName
				});

	const values = {
		candidate_name: jobseeker?.fullName || '',
		job_title:
			job_post?.translations?.[job_post?.translations?.[locale.toUpperCase()] ? locale.toUpperCase() : 'EN']
				?.title ||
			job_post?.basic_details?.title ||
			'',
		stageName,
		createdBy:
			createdBy?.fullName ||
			createdBy?.companyName ||
			comments?.by?.full_name ||
			comments?.delegatee?.full_name ||
			''
	};

	const {getActionText} = useLogsDetails({
		log: activityLog
			? {
					...activityLog,
					action: activityLog.action?.replace('talent_acquisition.', '')
				}
			: undefined,
		jobTitle: job_post?.basic_details?.title,
		fullName: jobseeker?.fullName,
		stageName,
		createdBy: values.createdBy,
		companyName: createdBy?.companyName,
		t
	});

	const getTranslatedComment = (part: string) => {
		const cleanPart = part.replace('talent_acquisition.', '');

		if (cleanPart.includes(' ') || !cleanPart) {
			return cleanPart;
		}

		return t(cleanPart.toLowerCase(), {
			...values,
			defaultValue: cleanPart
		});
	};

	return {
		getActionText,
		getTranslatedComment
	};
};
