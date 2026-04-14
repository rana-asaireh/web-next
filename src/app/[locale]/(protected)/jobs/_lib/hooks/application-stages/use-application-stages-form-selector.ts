import {useWatch, useFormContext} from 'react-hook-form';
import {useEffect, useRef} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {InputSchema, ValuesTypes} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getDefaultApplicationStagesSchema} from '@jobs/_lib/utils/application-stages/application-stages-form-selector.schema';
import {APPLICATION_STAGES_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	IApplicationStage,
	IApplicationStagesProps,
	IStageTemplate,
	IUseApplicationStagesFormSelectorReturn
} from '@jobs/_lib/models/application-stages.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	buildStagesDropdownOptions,
	getOrderedSelectedStageIds,
	getStagesIds
} from '@jobs/_lib/utils/application-stages/application-stages-form-selector.';

export const useApplicationStagesFormSelector = ({
	schema,
	shouldResetOnDeletedTemplate
}: IApplicationStagesProps = {}): IUseApplicationStagesFormSelectorReturn => {
	const t = useTranslations('jobs');
	const locale = useLocale();
	const {setValue} = useFormContext();
	const {settings: {stage_templates_enabled: isStageTemplateEnabled = false} = {}} = useWebsiteSettings();
	const stageTemplateFieldName =
		schema && isStageTemplateEnabled
			? (schema[0]?.name as string) || ''
			: isStageTemplateEnabled
				? 'stage_template'
				: '';
	const stagesCloneFieldName = schema
		? (isStageTemplateEnabled ? (schema[1]?.name as string) : (schema[0]?.name as string)) || 'stages_clone'
		: 'stages_clone';
	const stageTemplateValue = useWatch({name: stageTemplateFieldName, disabled: !isStageTemplateEnabled});
	const {data: stageTemplateData} = useKbFetch<IStageTemplate>({
		url: APPLICATION_STAGES_API_LINKS.GET_STAGE_TEMPLATE_BY_ID(stageTemplateValue),
		shouldHitApi: isStageTemplateEnabled && !!stageTemplateValue
	});

	// --- Template-based stages fetch (only when templates are enabled) ---
	const {data: templateStagesData, isLoading: isTemplateStagesLoading} = useKbFetch<{
		docs: IApplicationStage[];
	}>({
		url: APPLICATION_STAGES_API_LINKS.GET_STAGE_TEMPLATE_APPLICATION_STAGES({
			templateId: stageTemplateValue,
			limit: 4000
		}),
		shouldHitApi: isStageTemplateEnabled && !!stageTemplateValue
	});
	const selectedTemplateStages = templateStagesData?.docs || [];
	const isTemplateChangedByUserRef = useRef(false);

	// --- Default stages fetch (only when templates are disabled) ---
	const {data: defaultStagesData = [], isLoading: isDefaultStagesLoading} = useKbFetch<IApplicationStage[]>({
		url: APPLICATION_STAGES_API_LINKS.GET_APPLICATION_STAGES_FOR_JOB_POST,
		shouldHitApi: !isStageTemplateEnabled
	});

	const activeSchema: InputSchema[] = schema
		? schema
		: getDefaultApplicationStagesSchema({
				t,
				locale,
				isStageTemplateEnabled,
				stagesOptions: () =>
					buildStagesDropdownOptions({
						stages: isStageTemplateEnabled ? selectedTemplateStages : defaultStagesData,
						locale
					}),
				deletedSelectedTemplate:
					stageTemplateData?.deleted && !shouldResetOnDeletedTemplate ? stageTemplateData : undefined
			});
	const stageTemplatesSchema = isStageTemplateEnabled ? activeSchema[0] : null;
	const stageCloneSchema = isStageTemplateEnabled ? activeSchema[1] : activeSchema[0];

	useEffect(() => {
		if (shouldResetOnDeletedTemplate && stageTemplateData?.deleted) {
			setValue(stageTemplateFieldName, '');
			setValue(stagesCloneFieldName, []);
		}
	}, [stageTemplateData]);

	// Auto-select all stages when a new template's data loads
	// isTemplateChangedByUserRef is used to check if the stage template was changed by user,
	// to not affect on form default values
	useEffect(() => {
		if (
			isStageTemplateEnabled &&
			!isTemplateStagesLoading &&
			selectedTemplateStages.length &&
			isTemplateChangedByUserRef.current
		) {
			const allStageIds = getStagesIds(selectedTemplateStages);
			setValue(stagesCloneFieldName, allStageIds);
			isTemplateChangedByUserRef.current = false;
		}
	}, [selectedTemplateStages, isTemplateStagesLoading]);

	useEffect(() => {
		if (!isStageTemplateEnabled && defaultStagesData.length) {
			const defaultStageIds = getStagesIds(defaultStagesData);
			setValue(stagesCloneFieldName, defaultStageIds);
		}
	}, [defaultStagesData, isDefaultStagesLoading, isStageTemplateEnabled]);

	const onTemplateChange = ({inputValue}: {inputValue?: ValuesTypes}) => {
		isTemplateChangedByUserRef.current = true;
		if (!inputValue) {
			setValue(stagesCloneFieldName, []);
		}
	};

	const onStagesCloneChange = ({inputValue}: {inputValue?: ValuesTypes}) => {
		if (!selectedTemplateStages.length || !Array.isArray(inputValue)) return;
		const selectedIds = inputValue as string[];
		const sortedStagesIdsBasedOnOrder = getOrderedSelectedStageIds({stages: selectedTemplateStages, selectedIds});

		// Only update the form value if the order has changed to prevent unnecessary re-renders
		if (JSON.stringify(selectedIds) !== JSON.stringify(sortedStagesIdsBasedOnOrder)) {
			setValue(stagesCloneFieldName, sortedStagesIdsBasedOnOrder);
		}
	};

	return {
		stageTemplatesSchema: isStageTemplateEnabled ? stageTemplatesSchema : null,
		stageCloneSchema,
		isStageTemplateEnabled,
		onTemplateChange,
		onStagesCloneChange
	};
};
