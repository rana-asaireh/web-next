import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams, OptionsCallback} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {APPLICATION_STAGES_API_LINKS} from '@jobs/_lib/constants/apis';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';

export const getDefaultApplicationStagesSchema = ({
	t,
	locale,
	stagesOptions,
	isStageTemplateEnabled
}: {
	t: ITranslateFunction;
	locale: string;
	stagesOptions?: OptionsCallback;
	isStageTemplateEnabled?: boolean;
}): InputSchema[] => {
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
			return (data as {name: string; _id: string}[]).map((template) => ({
				id: template._id,
				value: template._id,
				label: getFieldTranslation({field: template, locale})
			}));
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
		...(!isStageTemplateEnabled
			? {
					dropdownConfig: {
						api: APPLICATION_STAGES_API_LINKS.GET_APPLICATION_STAGES_FOR_JOB_POST
					},
					options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
						return (data as IApplicationStage[]).map((stage) => ({
							id: stage._id,
							value: stage._id,
							label: getFieldTranslation({field: stage, locale}),
							disabled: stage.fixed
						}));
					}
				}
			: {options: stagesOptions})
	};

	return [stageTemplateSchema, stagesCloneSchema];
};
