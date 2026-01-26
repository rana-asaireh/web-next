import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {formatApproversToOptions} from './multi-selection-dropdown-approvers';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IApproverLevelDropdownConfig} from '@settings/_lib/models/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers.interface';

export const getApproverLevelSchema = ({
	t,
	index,
	namePrefix,
	dropdownConfig
}: {
	t: ITranslateFunction;
	index: number;
	namePrefix: string;
	dropdownConfig?: IApproverLevelDropdownConfig;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: `${namePrefix}.${index}.admins`,
		label: `${t('approver')} ${index + 1}`,
		placeholder: t('select'),
		clearable: true,
		multiselect: true,
		searchable: true,
		validations: [{rule: 'required'}],
		SWRConfig,
		options: ({data}: {data?: unknown[]}) => {
			return formatApproversToOptions({data: data as IAdminUserData[]});
		},
		dropdownConfig: {
			api: dropdownConfig?.api || '',
			searchTermKey: dropdownConfig?.searchTermKey || 'name'
		}
	};
};
