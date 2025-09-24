import {EAccessRequestStatus} from '@settings/_lib/models/admin-access-requests.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const generateAccessRequestStatusList = ({
	t
}: {
	t: ITranslateFunction;
}): {
	value: EAccessRequestStatus;
	label: string;
}[] =>
	Object.values(EAccessRequestStatus).map((status) => ({
		value: status,
		label: t(status)
	}));
