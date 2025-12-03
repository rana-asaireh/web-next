import {useRouter} from 'next/navigation';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseSurveyBuilderLayoutsActionsReturn} from '@settings/_lib/models/survey-builder.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {FieldValues} from 'react-hook-form';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';
import {IKbListCardItem} from '@bloovo/web-core/ui';

export const useSurveyBuilderLayoutsActions = (): IUseSurveyBuilderLayoutsActionsReturn => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('survey_builder');

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE,
			router
		});
	};

	const surveyBuilderLayoutsActions = ({id}: {id?: string}) => {
		return {
			delete: async (payload: FieldValues) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.DELETE_LAYOUT(id!, false), {
					method: 'DELETE',
					payload
				});
			},
			restore: async (payload: FieldValues) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.DELETE_LAYOUT(id!, true), {
					method: 'DELETE',
					payload
				});
			}
		};
	};

	const onClickDeleteButton = async ({item, actionType}: {item: IKbListCardItem; actionType: string}) => {
		try {
			setIsLoading(true);
			const actions = surveyBuilderLayoutsActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});
			const successMessageKey =
				actionType === 'restore' ? 'layout_restore_success_message' : 'layout_delete_success_message';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS]
			});
			showSuccessToast({
				message: t(successMessageKey, {value: item.name})
			});
		} finally {
			setIsLoading(false);
		}
	};

	const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
		handleRouting({
			targetUrl: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_UPDATE.replace('[id]', item._id),
			router
		});
	};

	return {
		onClickCreateButton,
		onClickDeleteButton,
		onClickEditButton,
		isLoading
	};
};
