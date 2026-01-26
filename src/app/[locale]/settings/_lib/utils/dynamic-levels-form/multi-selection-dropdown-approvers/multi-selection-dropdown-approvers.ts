import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IKbOption} from '@bloovo/web-core/ui';

export const formatApproversToOptions = ({data}: {data?: IAdminUserData[]}): IKbOption[] => {
	return (
		data?.map((item) => ({
			label: item.full_name || item.name || '',
			value: item._id || '',
			id: item._id
		})) || []
	);
};
