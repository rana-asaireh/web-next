import {getDefaultOptions} from '@theme/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {USERS_APIS} from '@users/_lib/constants/apis';

export const getUsersListFilterSettingsSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'role',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_role'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_USERS_ROLES
			},
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'org_structures',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_organization_structure'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_ORG_STRUCTURES
			},
			multiselect: true,
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'status',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_status'
			},
			SWRConfig,
			options: () => getDefaultOptions({t})
		}
	];
};
