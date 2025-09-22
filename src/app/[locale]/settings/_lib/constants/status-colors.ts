import {EAccessRequestStatus} from '@settings/_lib/models/admin-access-requests.interface';

export const statusColors: Record<EAccessRequestStatus, string> = {
	[EAccessRequestStatus.ACCEPTED]: 'green',
	[EAccessRequestStatus.REJECTED]: 'red',
	[EAccessRequestStatus.PENDING]: 'yellow'
};
