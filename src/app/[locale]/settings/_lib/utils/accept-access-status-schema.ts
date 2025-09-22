import {InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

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
			fetchByApi: {api: ADMIN_ACCESS_REQUESTS_API.ROLES},
			validations: [{rule: 'required'}],
			SWRConfig,
			options: [],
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
