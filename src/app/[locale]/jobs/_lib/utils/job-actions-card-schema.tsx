import EditJob from '@jobs/_lib/components/job-card/actions-card/edit-job';
import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import {USER_TYPE} from '@core/constants/general';

export const JobActionsCardSchema = ({
	id
}: {
	id: string;
}): IJobCardActionButton[] => {
	const allowedUserTypes = [USER_TYPE.EMPLOYER, USER_TYPE.EMPLOYEE];

	return [
		// {
		// 	name: 'broadcast',
		// 	Component: BroadcastJob
		// },
		{
			name: 'edit',
			Component: EditJob,
			props: {id}, // Pass the id here,
			allowedUserTypes: allowedUserTypes
		}
	];
};
