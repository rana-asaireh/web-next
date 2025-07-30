import {IJobCardActionButton} from '@bloovo/web-core/ui';
import EditJob from '@jobs/_lib/components/job-card/actions-card/edit-job';
import {USER_TYPE} from '@users/_lib/models/user.enum';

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
