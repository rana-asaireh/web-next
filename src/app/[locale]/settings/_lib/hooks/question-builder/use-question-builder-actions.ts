import {IUseQuestionBuilderActions} from '@settings/_lib/models/question-builder/question-builder.interface';
import {useRouter} from 'next/navigation';
import {QUESTION_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@/app/[locale]/auth/_lib/utils/routes-management';
import {FieldValues} from 'react-hook-form';
import {QUESTION_BUILDER_API} from '../../constants/api';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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

	const onClickEdit = ({id}: {id: string}) => {
		const editRoute = QUESTION_BUILDER_ROUTES.EDIT_QUESTION_BUILDER.replace(
			'[id]',
			id
		);
		handleRouting({router, targetUrl: editRoute});
	};

	const onClickDelete = async ({
		id,
		restore,
		questionBuilderName
	}: {
		id: string;
		restore: boolean;
		questionBuilderName: string;
	}) => {
		try {
			setIsLoading(true);
			const actions = questionBuilderCardActions({questionsGroupId: id});
			const actionType = restore ? 'restore' : 'delete';
			await actions[actionType]({});

			const successMessageKey = restore
				? 'restore_value_success'
				: 'delete_value_success';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [QUESTION_BUILDER_API.LIST]
			});
			showSuccessToast({
				message: t(successMessageKey, {value: questionBuilderName})
			});
		} finally {
			setIsLoading(false);
		}
	};

	const onClickAddButton = () => {
		handleRouting({
			router,
			targetUrl: QUESTION_BUILDER_ROUTES.CREATE_QUESTION_BUILDER
		});
	};

	return {
		onClickEdit,
		onClickDelete,
		onClickAddButton,
		isLoading
	};
};
