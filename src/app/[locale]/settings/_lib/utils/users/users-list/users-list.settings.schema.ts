import {getDefaultOptions} from '@theme/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';

export const getUsersListSettingsSchema = ({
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
				api: USERS_SETTINGS_LINKS.GET_USERS_ROLES_FOR_FILTER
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
				api: USERS_SETTINGS_LINKS.GET_ORG_STRUCTURES_FOR_FILTER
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
			options: () => {
				const statusOptions = getDefaultOptions({t});

				return statusOptions;
			}
		}
	];
};
