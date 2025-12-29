import {IUseQuestionBuilderActions} from '@settings/_lib/models/question-builder/question-builder.interface';
import {useRouter} from 'next/navigation';
import {QUESTION_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {FieldValues} from 'react-hook-form';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IKbListCardItem} from '@bloovo/web-core/ui';

export const useQuestionBuilderCardActions = (): IUseQuestionBuilderActions => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('question_builder');

	const questionBuilderCardActions = ({
		questionsGroupId
	}: {
		questionsGroupId?: string;
	}) => {
		return {
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					QUESTION_BUILDER_API.DELETE(questionsGroupId!, false),
					{
						method: 'DELETE',
						payload
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					QUESTION_BUILDER_API.DELETE(questionsGroupId!, true),
					{
						method: 'DELETE',
						payload
					}
				);
			}
		};
	};

	const onClickDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		try {
			setIsLoading(true);
			const actions = questionBuilderCardActions({
				questionsGroupId: item._id
			});

			await actions[actionType as 'delete' | 'restore']({});

			const successMessageKey =
				actionType === 'restore'
					? 'restore_value_success'
					: 'delete_value_success';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [QUESTION_BUILDER_API.LIST]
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
			router,
			targetUrl: QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER
		});
	};

	const onClickEdit = ({id}: {id: string}) => {
		const editRoute = QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER.replace(
			'[id]',
			id
		);
		handleRouting({router, targetUrl: editRoute});
	};

	return {
		onClickEdit,
		onClickDelete,
		onClickCreateButton,
		isLoading
	};
};
