import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {ISurveyBuilderActiveLayout} from '@settings/_lib/models/survey-builder-themes.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

export const useSurveyBuilderActiveLayout = (): {
	activeLayout?: ISurveyBuilderActiveLayout;
	isLoading: boolean;
} => {
	const {data: activeLayout, isLoading} = useKbFetch<ISurveyBuilderActiveLayout>({
		url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_LAYOUT
	});

	return {activeLayout, isLoading};
};
