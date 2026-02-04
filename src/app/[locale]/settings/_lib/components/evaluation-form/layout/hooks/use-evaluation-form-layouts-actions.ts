import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {EVALUATION_FORM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IEvaluationFormLayout, IUseEvaluationFormActionsReturn} from '@settings/_lib/models/evaluation-form.interface';

export const useEvaluationFormLayoutsActions = (): IUseEvaluationFormActionsReturn => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('evaluation_form');

	const evaluationFormActions = ({id}: {id?: string}) => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async (payload: FieldValues) => {
				await kbFetch(EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_UPDATE({id}), {
					method: 'PUT',
					payload
				});
			},
			delete: async (payload: FieldValues) => {
				const {_id, deleted} = payload as IEvaluationFormLayout;
				await kbFetch(EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_DELETE({_id, deleted}), {
					method: 'DELETE'
				});
			},
			restore: async (payload: FieldValues) => {
				const {_id, deleted} = payload as IEvaluationFormLayout;
				await kbFetch(EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_DELETE({_id, deleted}), {
					method: 'DELETE'
				});
			}
		};
	};

	const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
		handleRouting({
			targetUrl: EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE.replace(
				'[evaluationFormLayoutId]',
				item._id
			),
			router
		});
	};

	const onClickDeleteButton = async ({item, actionType}: {item: IKbListCardItem; actionType: string}) => {
		try {
			setIsLoading(true);
			const actions = evaluationFormActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const successMessageKey =
				actionType === 'restore'
					? 'evaluation_form_layout_restored_successfully'
					: 'evaluation_form_layout_deleted_successfully';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST],
				revalidate: true
			});
			showSuccessToast({
				message: t(successMessageKey)
			});
		} finally {
			setIsLoading(false);
		}
	};

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: EVALUATION_FORM_ROUTES.EVALUATION_FORM_LAYOUTS_CREATE,
			router
		});
	};

	return {
		evaluationFormActions: evaluationFormActions as IUseEvaluationFormActionsReturn['evaluationFormActions'],
		onClickEditButton,
		onClickDeleteButton,
		onClickCreateButton,
		isLoading
	};
};
