import {AccessRequestStatusEnum} from '@settings/_lib/models/admin-access-requests.interface';

export const accessRequestStatus: Record<AccessRequestStatusEnum, string> = {
	[AccessRequestStatusEnum.ACCEPTED]: 'success',
	[AccessRequestStatusEnum.REJECTED]: 'danger',
	[AccessRequestStatusEnum.PENDING]: 'warning'
};
