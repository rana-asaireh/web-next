import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ASSESSMENT_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {ASSESSMENT_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseAssessmentBuilderActionsReturn} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

export const useAssessmentBuilderActions =
	(): IUseAssessmentBuilderActionsReturn => {
		const router = useRouter();
		const [isLoading, setIsLoading] = useState(false);
		const t = useTranslations('assessment_builder');

		const assessmentBuilderActions = ({id}: {id?: string}) => {
			return {
				create: async ({...payload}: FieldValues) => {
					await kbFetch(ASSESSMENT_BUILDER_API_LINKS.CREATE, {
						method: 'POST',
						payload
					});
				},
				update: async ({...payload}: FieldValues) => {
					await kbFetch(ASSESSMENT_BUILDER_API_LINKS.UPDATE(id!), {
						method: 'PUT',
						payload
					});
				},
				delete: async ({...payload}: FieldValues) => {
					await kbFetch(
						ASSESSMENT_BUILDER_API_LINKS.DELETE(id!, false),
						{
							method: 'DELETE',
							payload
						}
					);
				},
				restore: async ({...payload}: FieldValues) => {
					await kbFetch(
						ASSESSMENT_BUILDER_API_LINKS.DELETE(id!, true),
						{
							method: 'DELETE',
							payload
						}
					);
				}
			};
		};

		const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
			handleRouting({
				targetUrl: ASSESSMENT_BUILDER_ROUTES.UPDATE.replace(
					'[id]',
					item._id
				),
				router
			});
		};

		const onClickDeleteButton = async ({
			actionType,
			item
		}: {
			actionType: string;
			item: IKbListCardItem;
		}) => {
			try {
				setIsLoading(true);
				const actions = assessmentBuilderActions({id: item._id});
				await actions[actionType as 'delete' | 'restore']({...item});

				const successMessageKey =
					actionType === 'restore'
						? 'restore_value_success'
						: 'delete_value_success';
				await revalidateByBaseApiKeys({
					keysToRevalidate: [ASSESSMENT_BUILDER_API_LINKS.GET_ALL]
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
				targetUrl: ASSESSMENT_BUILDER_ROUTES.CREATE,
				router
			});
		};

		return {
			assessmentBuilderActions,
			onClickEditButton,
			onClickDeleteButton,
			onClickCreateButton,
			isLoading
		};
	};
