import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams, OptionsCallback} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {APPLICATION_STAGES_API_LINKS} from '@jobs/_lib/constants/apis';
import {IStageTemplate} from '@jobs/_lib/models/application-stages.interface';

export const getDefaultApplicationStagesSchema = ({
	t,
	locale,
	stagesOptions,
	isStageTemplateEnabled,
	deletedSelectedTemplate
}: {
	locale: string;
	isStageTemplateEnabled?: boolean;
	t: ITranslateFunction;
	stagesOptions?: OptionsCallback;
	deletedSelectedTemplate?: IStageTemplate;
}): InputSchema[] => {
	const {_id: deletedSelectedTemplateId} = deletedSelectedTemplate || {};
	const stageTemplateSchema: InputSchema = {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'stage_template',
		label: t('stage_template'),
		placeholder: t('select'),
		clearable: false,
		SWRConfig,
		validations: [{rule: VALIDATION_RULES.REQUIRED}],
		dropdownConfig: {
			api: APPLICATION_STAGES_API_LINKS.GET_STAGE_TEMPLATES,
			searchTermKey: 'query'
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			const apiOptions = (data as {name: string; _id: string}[]).map((template) => ({
				id: template._id,
				value: template._id,
				label: getFieldTranslation({field: template, locale})
			}));
			if (deletedSelectedTemplateId) {
				return [
					{
						id: deletedSelectedTemplateId,
						value: deletedSelectedTemplateId,
						label: getFieldTranslation({field: deletedSelectedTemplate, locale})
					},
					...apiOptions
				];
			}

			return apiOptions;
		}
	};

	const stagesCloneSchema: InputSchema = {
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'stages_clone',
		label: t('select_stage_to_use'),
		placeholder: t('select'),
		validations: [{rule: VALIDATION_RULES.REQUIRED}],
		multiselect: true,
		SWRConfig,
		options: stagesOptions
	};

	return isStageTemplateEnabled ? [stageTemplateSchema, stagesCloneSchema] : [stagesCloneSchema];
};
