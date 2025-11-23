import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {SURVEY_BUILDER_LIST_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseSurveyBuilderActionsReturn} from '@settings/_lib/models/survey-builder-list/survey-builder.interface';

export const useSurveyBuilderListActions =
	(): IUseSurveyBuilderActionsReturn => {
		const router = useRouter();
		const [isLoading, setIsLoading] = useState(false);
		const t = useTranslations('survey_builder_list');

		const surveyBuilderActions = ({id}: {id?: string}) => {
			return {
				create: async ({...payload}: FieldValues) => {
					await kbFetch(SURVEY_BUILDER_API_LINKS.CREATE, {
						method: 'POST',
						payload
					});
				},
				update: async ({...payload}: FieldValues) => {
					await kbFetch(SURVEY_BUILDER_API_LINKS.UPDATE(id!), {
						method: 'PUT',
						payload
					});
				},
				delete: async ({...payload}: FieldValues) => {
					await kbFetch(SURVEY_BUILDER_API_LINKS.DELETE(id!, false), {
						method: 'DELETE',
						payload
					});
				},
				restore: async ({...payload}: FieldValues) => {
					await kbFetch(SURVEY_BUILDER_API_LINKS.DELETE(id!, true), {
						method: 'DELETE',
						payload
					});
				}
			};
		};

		const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
			handleRouting({
				targetUrl: SURVEY_BUILDER_LIST_ROUTES.UPDATE.replace(
					'[id]',
					item._id
				),
				router
			});
		};

		const onClickDeleteButton = async ({
			item,
			actionType
		}: {
			item: IKbListCardItem;
			actionType: string;
		}) => {
			try {
				setIsLoading(true);
				const actions = surveyBuilderActions({id: item._id});
				await actions[actionType as 'delete' | 'restore']({...item});

				const successMessageKey =
					actionType === 'restore'
						? 'restore_value_success'
						: 'delete_value_success';
				await revalidateByBaseApiKeys({
					keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL]
				});
				showSuccessToast({
					message: t(successMessageKey, {value: item.name})
				});
			} finally {
				setIsLoading(false);
			}
		};
		const onClickCreateButton = () => {
			handleRouting({
				targetUrl: SURVEY_BUILDER_LIST_ROUTES.CREATE,
				router
			});
		};

		return {
			onClickEditButton,
			onClickDeleteButton,
			onClickCreateButton,
			isLoading
		};
	};
