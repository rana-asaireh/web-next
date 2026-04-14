import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {
	ISurveyBuilderActiveLayout,
	ISurveyBuilderThemeList
} from '@settings/_lib/models/survey-builder-themes.interface';

export const useSurveyBuilderTheme = (): {
	themesData?: ISurveyBuilderThemeList;
	isLoading: boolean;
	error?: Errors | null;
	activeLayout?: ISurveyBuilderActiveLayout;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();

	const {
		data: themesData,
		isLoading: isThemesLoading,
		error
	} = useKbFetch<ISurveyBuilderThemeList>({
		url: `${SURVEY_BUILDER_API_LINKS.GET_ALL_THEMES}?${queryString}`
	});

	const {data: activeLayout, isLoading: isActiveLayoutLoading} = useKbFetch<ISurveyBuilderActiveLayout>({
		url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_LAYOUT
	});

	return {
		activeLayout,
		themesData,
		isLoading: isThemesLoading || isActiveLayoutLoading,
		error
	};
};
