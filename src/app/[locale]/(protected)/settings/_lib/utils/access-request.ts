import {AccessRequestStatusEnum} from '@settings/_lib/models/admin-access-requests.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const generateAccessRequestStatusList = ({
	t
}: {
	t: ITranslateFunction;
}): {
	value: AccessRequestStatusEnum;
	label: string;
}[] =>
	Object.values(AccessRequestStatusEnum).map((status) => ({
		value: status,
		label: t(status)
	}));
