import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {JOB_EXTRA_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@/app/[locale]/auth/_lib/utils/routes-management';

export const useJobPostExtraFieldsActions = (): {
	jobPostExtraFieldsActions: ({id}: {id?: string}) => {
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
	onClickAddButton: () => void;
	isLoading: boolean;
} => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('job_post_extra_fields');

	const jobPostExtraFieldsActions = ({id}: {id?: string}) => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(JOB_POST_EXTRA_FIELDS_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(JOB_POST_EXTRA_FIELDS_API_LINKS.UPDATE(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					JOB_POST_EXTRA_FIELDS_API_LINKS.DELETE(id!, false),
					{
						method: 'DELETE',
						payload
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					JOB_POST_EXTRA_FIELDS_API_LINKS.DELETE(id!, true),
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
			targetUrl: JOB_EXTRA_FIELDS_ROUTES.UPDATE_JOB_EXTRA_FIELDS.replace(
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
			const actions = jobPostExtraFieldsActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const successMessageKey =
				actionType === 'restore'
					? 'restore_value_success'
					: 'delete_value_success';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL]
			});
			showSuccessToast({
				message: t(successMessageKey, {value: item.name})
			});
		} finally {
			setIsLoading(false);
		}
	};

	const onClickAddButton = () => {
		handleRouting({
			targetUrl: JOB_EXTRA_FIELDS_ROUTES.CREATE_JOB_EXTRA_FIELDS,
			router
		});
	};

	return {
		jobPostExtraFieldsActions,
		onClickEditButton,
		onClickDeleteButton,
		onClickAddButton,
		isLoading
	};
};
