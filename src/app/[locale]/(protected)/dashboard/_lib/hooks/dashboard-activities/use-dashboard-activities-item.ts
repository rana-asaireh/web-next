import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLogsDetails} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/hooks/use-logs-details';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {resolveActivityStageName, buildActivityTranslationValues} from '@dashboard/_lib/utils/dashboard-activities';

export const useDashboardActivitiesItem = ({
	activity,
	t,
	locale
}: {
	activity: IDashboardActivity;
	t: ITranslateFunction;
	locale: string;
}): {getActionText: () => string | undefined; getTranslatedComment: (part: string) => string} => {
	const {log: activityLog, job_application, stage, createdBy} = activity || {};
	const {jobseeker, job_post} = job_application || {};
	const {basic_details} = job_post ?? {};
	const lang = locale.toUpperCase();
	const rawStageName = getFieldTranslation({field: stage, locale: lang}) || '';
	const stageName = resolveActivityStageName({rawStageName, t});
	const values = buildActivityTranslationValues({activity, lang, stageName});

	const {getActionText} = useLogsDetails({
		log: activityLog
			? {
					...activityLog,
					action: activityLog.action?.replace('talent_acquisition.', '')
				}
			: undefined,
		jobTitle: basic_details?.title,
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
