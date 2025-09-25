import {IKbOption, InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {INPUT_TYPE, TEXT_LIMIT} from '@bloovo/web-core/constants';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getAcceptAccessStatusInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'roles',
			label: t('roles'),
			placeholder: t('select'),
			component: KbDropdownByApi,
			fetchByApi: {api: ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_ROLES},
			validations: [{rule: 'required'}],
			SWRConfig,
			multiselect: true
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			autosize: true,
			resize: 'vertical',
			label: t('reason'),
			name: 'reason',
			placeholder: t('enter'),
			validations: [
				{rule: 'min', value: 10},
				{rule: 'max', value: 256}
			],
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
		{id: 'all', value: 'null', label: t('all')},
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
