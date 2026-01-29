import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IKbOption} from '@bloovo/web-core/ui';

export const formatApproversToOptions = ({data}: {data?: IAdminUserData[]}): IKbOption[] => {
	return (
		data?.map(({full_name, name, _id}) => ({
			label: full_name || name || '',
			value: _id || '',
			id: _id
		})) || []
	);
};
