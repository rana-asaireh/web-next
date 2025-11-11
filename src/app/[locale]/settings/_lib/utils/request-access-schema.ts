import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE, TEXT_LIMIT} from '@bloovo/web-core/constants';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IRoleOption} from '@settings/_lib/models/admin-access-requests.interface';

export const getAcceptAccessStatusInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'roles',
			label: t('roles'),
			placeholder: t('select'),
			dropdownConfig: {
				api: ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_ROLES,
				searchTermKey: 'name'
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				return (
					(data as IRoleOption[])?.map(
						({name, _id}: IRoleOption): IKbOption => ({
							id: _id,
							value: _id,
							label: name
						})
					) || []
				);
			},
			validations: [{rule: 'required'}],
			SWRConfig,
			multiselect: true,
			isDebounced: true
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			autosize: true,
			resize: 'vertical',
			label: t('reason'),
			name: 'reason',
			placeholder: t('enter'),
			minRows: 3
		}
	];
};
export const getRejectAccessStatusInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			autosize: true,
			resize: 'vertical',
			label: t('reason'),
			name: 'reason',
			placeholder: t('enter'),
			validations: [
				{rule: 'required'},
				{rule: 'min', value: 10},
				{rule: 'max', value: TEXT_LIMIT}
			],
			minRows: 3
		}
	];
};
export const getAccessStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => {
	return [
		{
			id: 'pending',
			value: 'pending',
			label: t('pending')
		},
		{
			id: 'accepted',
			value: 'accepted',
			label: t('accepted')
		},
		{
			id: 'rejected',
			value: 'rejected',
			label: t('rejected')
		}
	];
};
