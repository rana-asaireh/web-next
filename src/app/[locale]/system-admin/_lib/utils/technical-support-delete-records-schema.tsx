import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IModuleIdDoc} from '@system-admin/_lib/models/system-admin.interface';

export const getTechnicalSupportDeleteSchema = ({
	t,
	modelOptions,
	idsApiPath,
	modelDisabled
}: {
	t: (key: string) => string;
	modelOptions: IKbOption[];
	idsApiPath?: string;
	modelDisabled?: boolean;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'model',
		label: t('models'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		searchable: true,
		SWRConfig,
		options: (): IKbOption[] => modelOptions,
		disabled: modelDisabled
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'ids',
		label: t('object_ids'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		multiselect: true,
		searchable: true,
		SWRConfig,
		...(idsApiPath && {dropdownConfig: {api: idsApiPath}}),
		options: ({data}): IKbOption[] =>
			Array.isArray(data)
				? (data as IModuleIdDoc[]).map((row) => ({
						id: row._id,
						value: row._id,
						label: row.name
					}))
				: [],
		disabled: !idsApiPath || modelDisabled
	}
];
