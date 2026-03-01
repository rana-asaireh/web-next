import {useWatch, useFormContext} from 'react-hook-form';
import {useEffect, useRef} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {InputSchema, ValuesTypes} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getDefaultApplicationStagesSchema} from '@jobs/_lib/utils/application-stages/application-stages.schema';
import {APPLICATION_STAGES_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	buildStagesDropdownOptions,
	getOrderedSelectedStageIds
} from '@jobs/_lib/utils/application-stages/application-stages';
import {
	IApplicationStage,
	IApplicationStagesProps,
	IUseApplicationStagesFormSelectorReturn
} from '@jobs/_lib/models/application-stages.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useApplicationStagesFormSelector = ({
	schema
}: IApplicationStagesProps = {}): IUseApplicationStagesFormSelectorReturn => {
	const t = useTranslations('jobs');
	const locale = useLocale();
	const {setValue} = useFormContext();
	const {settings: {stage_templates_enabled: isStageTemplateEnabled = false} = {}} = useWebsiteSettings();

	const activeSchema: InputSchema[] = schema
		? schema
		: getDefaultApplicationStagesSchema({
				t,
				locale,
				isStageTemplateEnabled,
				stagesOptions: () => buildStagesDropdownOptions({stages: stagesData, locale})
			});

	const [stageTemplatesSchema, stageCloneSchema] = activeSchema;
	const stageTemplateFieldName = stageTemplatesSchema.name;
	const stagesCloneFieldName = stageCloneSchema.name;
	const stageTemplateValue = useWatch({name: stageTemplateFieldName});
	const {data, isLoading} = useKbFetch<{docs: IApplicationStage[]}>({
		url: APPLICATION_STAGES_API_LINKS.GET_STAGE_TEMPLATE_APPLICATION_STAGES({
			templateId: stageTemplateValue,
			limit: 4000
		}),
		shouldHitApi: isStageTemplateEnabled && !!stageTemplateValue
	});
	const stagesData = data?.docs || [];
	const isTemplateChangedByUserRef = useRef(false);

	// Auto-select all stages when a new template's data loads
	// isTemplateChangedByUserRef is used to check if the stage template was changed by user,
	// to not affect on form default values
	useEffect(() => {
		if (!isLoading && stagesData.length && isTemplateChangedByUserRef.current) {
			const allStageIds = stagesData.map((stage) => stage._id);
			setValue(stagesCloneFieldName, allStageIds);
			isTemplateChangedByUserRef.current = false;
		}
	}, [stagesData, isLoading]);

	const onTemplateChange = ({inputValue}: {inputValue?: ValuesTypes}) => {
		isTemplateChangedByUserRef.current = true;
		if (!inputValue) {
			setValue(stagesCloneFieldName, []);
		}
	};

	const onStagesCloneChange = ({inputValue}: {inputValue?: ValuesTypes}) => {
		if (!stagesData.length || !Array.isArray(inputValue)) return;
		const selectedIds = inputValue as string[];
		const sortedStagesIdsBasedOnOrder = getOrderedSelectedStageIds({stages: stagesData, selectedIds});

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
