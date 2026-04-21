import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {APPLICATION_STAGES_API_LINKS} from '@jobs/_lib/constants/apis';
import {IStageTemplate} from '@jobs/_lib/models/application-stages.interface';

export const getDashboardHiringStatusTemplateSchema = ({
	fieldName,
	placeholder,
	locale
}: {
	fieldName: string;
	placeholder: string;
	locale: string;
}): InputSchema => ({
	inputType: INPUT_TYPE.DROPDOWN,
	name: fieldName,
	placeholder,
	clearable: true,
	SWRConfig,
	dropdownConfig: {
		api: APPLICATION_STAGES_API_LINKS.GET_STAGE_TEMPLATES,
		searchTermKey: 'query'
	},
	options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
		(data as IStageTemplate[])
			.filter((template) => template._id !== undefined)
			.map((template) => ({
				id: template._id as string,
				value: template._id as string,
				label: getFieldTranslation({field: template, locale})
			}))
});
