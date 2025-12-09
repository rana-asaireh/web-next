import {kbFetch} from '@bloovo/web-core/utils';
import {SURVEY_BUILDER_API_LINKS} from '../../../constants/api';
import {ISurveyBuilderTheme} from '../../../models/survey-builder.interface';
import {revalidateByBaseApiKeys} from '@/app/[locale]/(core-adapter)/_lib/utils/swr';

export const useSurveyBuilderThemesActions = ({
	surveyBuilderTheme
}: {
	surveyBuilderTheme: ISurveyBuilderTheme;
}): {
	setThemeAsActive: () => Promise<void>;
} => {
	const setThemeAsActive = async () => {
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
