import {useWatch, useFormContext} from 'react-hook-form';
import {useEffect, useRef} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {InputSchema, ValuesTypes} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {STAGE_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {getDefaultApplicationStagesSchema} from '@jobs/_lib/utils/application-stages/application-stages.schema';
import {
	buildStagesDropdownOptions,
	ensureFixedStagesIncluded,
	sortStageIdsByOriginalOrder,
	hasStageSelectionChanged
} from '@jobs/_lib/utils/application-stages/application-stages';
import {
	IApplicationStage,
	IApplicationStagesProps,
	IUseApplicationStagesReturn
} from '@jobs/_lib/models/application-stages.interface';

export const useApplicationStages = ({schema}: IApplicationStagesProps = {}): IUseApplicationStagesReturn => {
	const t = useTranslations('jobs');
	const locale = useLocale();
	const {setValue} = useFormContext();
	const activeSchema: InputSchema[] = schema
		? schema
		: getDefaultApplicationStagesSchema({
				t,
				locale,
				stagesOptions: () => buildStagesDropdownOptions({stages: stagesData, locale})
			});

	const [stageTemplatesSchema, stageCloneSchema] = activeSchema;
	const stageTemplateFieldName = stageTemplatesSchema.name;
	const stagesCloneFieldName = stageCloneSchema.name;
	const stageTemplateValue = useWatch({name: stageTemplateFieldName});
	const {data, isLoading} = useKbFetch<{docs: IApplicationStage[]}>({
		url: STAGE_TEMPLATES_API_LINKS.GET_STAGE_TEMPLATE_APPLICATION_STAGES({
			templateId: stageTemplateValue,
			limit: 4000
		}),
		shouldHitApi: !!stageTemplateValue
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
		// we need to ensure that fixed stages are always included and the order of stages remains consistent with the template,
		// even if the user deselects and reselects stages in a different order.
		const selectedIds = inputValue as string[];
		const fixedStagesIds = ensureFixedStagesIncluded({selectedIds, stages: stagesData});
		const sortedStagesIdsBasedOnOrder = sortStageIdsByOriginalOrder({
			requiredIds: fixedStagesIds,
			stages: stagesData
		});
		const shouldReorderStageClones = hasStageSelectionChanged({
			currentIds: selectedIds, // this is current order of selected stages (which can be changed by user)
			correctedIds: sortedStagesIdsBasedOnOrder // this is the order of stages that we need to enforce based on template
		});

		if (shouldReorderStageClones) {
			setValue(stagesCloneFieldName, sortedStagesIdsBasedOnOrder);
		}
	};

	return {stageTemplatesSchema, stageCloneSchema, onTemplateChange, onStagesCloneChange};
};
