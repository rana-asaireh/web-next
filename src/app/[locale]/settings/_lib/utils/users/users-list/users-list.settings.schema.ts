import {getDefaultOptions} from '@/app/[locale]/(theme)/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {ICategory} from '@/app/[locale]/jobs/_lib/models/stages.interface';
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
				return (data as ICategory[]).map((item) => ({
					id: item._id,
					value: item._id,
					label: getFieldTranslation({field: item, locale})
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
				return (data as ICategory[]).map((item) => ({
					id: item._id,
					value: item._id,
					label: getFieldTranslation({field: item, locale})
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
