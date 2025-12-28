import {useDisclosure} from '@mantine/hooks';
import {printDomElement} from '@bloovo/web-core/utils';
import {
	ISurveyBuilderTheme,
	ISurveyBuilderThemePreviewCategory,
	ISurveyBuilderThemePreviewMarkingCriterion
} from '@settings/_lib/models/survey-builder-themes.interface';
import {kbFetch} from '@bloovo/web-core/utils';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	generatePreviewLayoutCategories,
	generatePreviewLayoutMarkingCriteria
} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';

const categories = generatePreviewLayoutCategories();
const markingCriteria = generatePreviewLayoutMarkingCriteria();
export const useSurveyBuilderThemeModal = (): {
	isPreviewModalOpen: boolean;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	handlePrint: (element: HTMLElement | null) => void;
	setThemeAsActive: ({surveyBuilderTheme}: {surveyBuilderTheme: ISurveyBuilderTheme}) => Promise<void>;
	categories: ISurveyBuilderThemePreviewCategory[];
	markingCriteria: ISurveyBuilderThemePreviewMarkingCriterion[];
} => {
	const [isPreviewModalOpen, {open: openPreviewModal, close: closePreviewModal}] = useDisclosure(false);

	const handlePrint = (element: HTMLElement | null) => {
		printDomElement({
			element
		});
	};

	const setThemeAsActive = async ({surveyBuilderTheme}: {surveyBuilderTheme: ISurveyBuilderTheme}) => {
		const {_id, active} = surveyBuilderTheme;
		if (active) return;
		await kbFetch(SURVEY_BUILDER_API_LINKS.SET_THEME_AS_ACTIVE(_id), {
			method: 'PUT',
			payload: {
				...surveyBuilderTheme,
				active: true
			}
		});
		await revalidateByBaseApiKeys({keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_THEMES]});
	};

	return {
		isPreviewModalOpen,
		openPreviewModal,
		closePreviewModal,
		handlePrint,
		setThemeAsActive,
		categories,
		markingCriteria
	};
};
