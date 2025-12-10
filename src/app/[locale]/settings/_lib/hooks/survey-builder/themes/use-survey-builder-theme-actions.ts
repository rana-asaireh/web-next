import {kbFetch} from '@bloovo/web-core/utils';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {ISurveyBuilderTheme} from '@settings/_lib/models/survey-builder-themes.interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useRef} from 'react';

export const useSurveyBuilderThemesActions = ({
	surveyBuilderTheme
}: {
	surveyBuilderTheme: ISurveyBuilderTheme;
}): {
	setThemeAsActive: () => Promise<void>;
} => {
	const clickedThemeRef = useRef<string>(null);

	const setThemeAsActive = async () => {
		if (clickedThemeRef.current === surveyBuilderTheme._id) return;
		clickedThemeRef.current = surveyBuilderTheme._id;
		const {_id, active} = surveyBuilderTheme;
		if (active) return;
		const url = SURVEY_BUILDER_API_LINKS.SET_THEME_AS_ACTIVE(_id);
		await kbFetch(url, {
			method: 'PUT',
			payload: {
				...surveyBuilderTheme,
				active: true
			}
		});
		await revalidateByBaseApiKeys({keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_THEMES]});
	};

	return {
		setThemeAsActive
	};
};
