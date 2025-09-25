import {AccessRequestStatusEnum} from '@settings/_lib/models/admin-access-requests.interface';

export const accessRequestStatusColors: Record<
	AccessRequestStatusEnum,
	string
> = {
	[AccessRequestStatusEnum.ACCEPTED]: 'success',
	[AccessRequestStatusEnum.REJECTED]: 'danger',
	[AccessRequestStatusEnum.PENDING]: 'warning'
};
