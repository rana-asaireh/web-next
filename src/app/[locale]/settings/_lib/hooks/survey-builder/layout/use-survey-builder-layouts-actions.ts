import {useRouter} from 'next/navigation';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {
	ISurveyBuilderLayout,
	IUseSurveyBuilderLayoutsActionsReturn
} from '@settings/_lib/models/survey-builder.interface';

export const useSurveyBuilderLayoutsActions = (): IUseSurveyBuilderLayoutsActionsReturn => {
	const router = useRouter();

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE,
			router
		});
	};

	const onClickDeleteButton = () => {
		// TODO: Implement delete button functionality
		// console.log('onClickDeleteButton');
	};

	const onClickEditButton = ({item}: {item: ISurveyBuilderLayout}) => {
		handleRouting({
			targetUrl: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE.replace('[id]', item._id),
			router
		});
	};

	return {
		onClickCreateButton,
		onClickDeleteButton,
		onClickEditButton
	};
};
