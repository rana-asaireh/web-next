import {useLogsDetails} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/hooks/use-logs-details';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {useTranslations} from 'next-intl';

export const useDashboardActivitiesItem = ({
	activity
}: {
	activity: IDashboardActivity;
}): {
	getActionText: () => string;
} => {
	const t = useTranslations('process_log');
	const {getActionText} = useLogsDetails({
		log: activity.log,
		jobTitle: activity.jobPost?.jobInformation?.jobTitle,
		fullName: activity.jobApplication?.jobseeker?.fullName,
		companyName: activity.createdBy?.companyName,
		t
	});

	return {
		getActionText
	};
};
