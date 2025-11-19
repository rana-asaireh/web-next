import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';

export const useFaceToFaceInterviewActions = (): {
	faceToFaceInterviewActions: ({id}: {id?: string}) => {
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
	const t = useTranslations('face_to_face_interview');

	const faceToFaceInterviewActions = ({id}: {id?: string}) => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(
					FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.UPDATE(id!),
					{
						method: 'PUT',
						payload
					}
				);
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.DELETE(id!, false),
					{
						method: 'DELETE',
						payload
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.DELETE(id!, true),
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
				INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.UPDATE.replace(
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
			const actions = faceToFaceInterviewActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const successMessageKey =
				actionType === 'restore'
					? 'restore_value_success'
					: 'delete_value_success';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_ALL
				]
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
			targetUrl: INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_ROUTES.CREATE,
			router
		});
	};

	return {
		faceToFaceInterviewActions,
		onClickEditButton,
		onClickDeleteButton,
		onClickCreateButton,
		isLoading
	};
};
