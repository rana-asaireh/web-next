import {useRouter, useSearchParams} from 'next/navigation';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {
	IUseSurveyBuilderLayoutsActionsReturn,
	ISurveyBuilderLayoutForm
} from '@settings/_lib/models/survey-builder-layout.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {FieldValues} from 'react-hook-form';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useRouteHistory} from '@bloovo/web-core/hooks';

export const useSurveyBuilderLayoutsActions = (): IUseSurveyBuilderLayoutsActionsReturn => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('survey_builder');
	const searchParams = useSearchParams();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const layoutVariables = ['${logo}', '${company_name}', '${content}'];

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_CREATE,
			router
		});
	};

	const surveyBuilderLayoutsActions = ({id}: {id?: string}) => {
		return {
			create: async ({name, content, active}: ISurveyBuilderLayoutForm) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.CREATE_LAYOUT, {
					method: 'POST',
					payload: {
						name,
						content,
						active: !!active,
						variables: layoutVariables
					}
				});
			},
			update: async ({name, content, active}: ISurveyBuilderLayoutForm) => {
				await kbFetch(SURVEY_BUILDER_API_LINKS.UPDATE_LAYOUT(id!), {
					method: 'PUT',
					payload: {
						name,
						content,
						active: !!active,
						variables: layoutVariables
					}
				});
			},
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

	const onSubmitLayoutForm = async ({
		formValue,
		id,
		isUpdateMode
	}: {
		formValue: ISurveyBuilderLayoutForm;
		id?: string;
		isUpdateMode: boolean;
	}) => {
		const params = new URLSearchParams(searchParams);
		const queryString = params.toString();
		const revalidateLayoutsList = `${SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS}?${queryString}`;

		const actions = surveyBuilderLayoutsActions({id});
		const actionType = isUpdateMode ? 'update' : 'create';
		await actions[actionType](formValue);

		showSuccessToast({
			message: isUpdateMode ? t('survey_layout_updated_successfully') : t('survey_layout_created_successfully')
		});

		// router.push(
		// 	getRouteWithLocale({
		// 		route: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST
		// 	})
		// );
		redirectToPreviousRoute({
			defaultRoute: getRouteWithLocale({
				route: SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST
			})
		});
		await revalidateByBaseApiKeys({
			keysToRevalidate: [revalidateLayoutsList],
			revalidate: true
		});
	};

	return {
		onClickCreateButton,
		onClickDeleteButton,
		onClickEditButton,
		onSubmitLayoutForm,
		layoutVariables,
		isLoading
	};
};
