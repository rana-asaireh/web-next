import {IJobCardActionButton} from '@bloovo/web-core/ui';
import EditJob from '@jobs/_lib/components/job-card/actions-card/edit-job';

export const JobActionsCardSchema = ({
	id
}: {
	id: string;
}): IJobCardActionButton[] => {
	return [
		// {
		// 	name: 'broadcast',
		// 	Component: BroadcastJob
		// },
		{
			name: 'edit',
			Component: EditJob,
			props: {id} // Pass the id here,
		}
	];
};
