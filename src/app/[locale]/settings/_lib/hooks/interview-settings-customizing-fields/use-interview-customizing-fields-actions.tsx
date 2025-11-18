import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';

export const useInterviewCustomizingFieldsActions = (): {
	interviewCustomizingActions: ({id}: {id?: string}) => {
		create: ({...payload}: FieldValues) => Promise<void>;
		update: ({...payload}: FieldValues) => Promise<void>;
		delete: ({...payload}: FieldValues) => Promise<void>;
		restore: ({...payload}: FieldValues) => Promise<void>;
	};
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickCreateButton: () => void;
	isLoading: boolean;
} => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('interview_customizing_fields');

	const interviewCustomizingActions = ({id}: {id?: string}) => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(INTERVIEW_EXTRA_FIELDS_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(INTERVIEW_EXTRA_FIELDS_API_LINKS.UPDATE(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					INTERVIEW_EXTRA_FIELDS_API_LINKS.DELETE(id!, false),
					{
						method: 'DELETE',
						payload
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					INTERVIEW_EXTRA_FIELDS_API_LINKS.DELETE(id!, true),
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
			targetUrl:
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.UPDATE_INTERVIEW_EXTRA_FIELDS.replace(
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
			const actions = interviewCustomizingActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const successMessageKey =
				actionType === 'restore'
					? 'restore_value_success'
					: 'delete_value_success';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL]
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
			targetUrl:
				INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.CREATE_INTERVIEW_EXTRA_FIELDS,
			router
		});
	};

	return {
		interviewCustomizingActions,
		onClickEditButton,
		onClickDeleteButton,
		onClickCreateButton,
		isLoading
	};
};
