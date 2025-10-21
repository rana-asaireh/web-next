'use client';

import {useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {REMINDERS_API_LINKS} from '../../constants/api';
import {
	IActionData,
	IReminder,
	IReminderData,
	IReminderReturns
} from '@settings/_lib/models/reminders.interface';
import {useDisclosure} from '@mantine/hooks';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {Errors} from '@bloovo/web-core/models';
import {useSearchParams} from 'next/navigation';
import {SETTINGS_REMINDERS_PERMISSIONS} from '@settings/_lib/permissions/settings.reminders.permissions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useReminders = (): IReminderData => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [initialValues, setInitialValues] = useState<IReminder | undefined>(
		undefined
	);
	const t = useTranslations('reminders');
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: remindersData,
		isLoading,
		error: fetchError
	} = useKbFetch<IReminderReturns>({
		url: `${REMINDERS_API_LINKS.REMINDERS_LIST_API}${queryString}`
	});
	useKbFetch<IActionData[]>({
		url: `${REMINDERS_API_LINKS.REMINDERS_ACTIONS_API}`
	});
	const remindersActions = ({id}: {id?: string}) => {
		return {
			create: async ({...payload}: IReminder) => {
				await kbFetch(REMINDERS_API_LINKS.REMINDERS_CREATE_API, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: IReminder) => {
				await kbFetch(REMINDERS_API_LINKS.REMINDERS_UPDATE_API({id}), {
					method: 'PUT',
					payload
				});
			}
		};
	};

	const onSubmit = async (values: IReminder) => {
		setIsSubmitting(true);
		const isUpdateMode = !!initialValues;
		try {
			const actions = remindersActions({id: initialValues?._id});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](values);

			showSuccessToast({
				message: t(
					isUpdateMode
						? 'reminders_updated_successfully'
						: 'reminders_created_successfully'
				)
			});
			closeModal();
			setInitialValues(undefined);
		} catch (error) {
			// TODO: handle the error globally later
			const titleError = (error as Errors)?.message.replace(
				/\w\S*/g,
				(word) =>
					word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
			);
			showDangerToast({
				title: titleError,
				message: ''
			});
		} finally {
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${REMINDERS_API_LINKS.REMINDERS_LIST_API}${queryString}`
				]
			});
			setIsSubmitting(false);
		}
	};

	const openSelectedRemider = async ({
		reminderItem
	}: {
		reminderItem: IReminder;
	}) => {
		const reminderSelectedItem = {...reminderItem};
		setInitialValues(reminderSelectedItem);
		openModal();
	};

	const deleteReminder = async ({id}: {id: string}) => {
		try {
			await kbFetch(`${REMINDERS_API_LINKS.REMINDERS_DELETE_API({id})}`, {
				method: 'DELETE'
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${REMINDERS_API_LINKS.REMINDERS_LIST_API}${queryString}`
				]
			});
			showSuccessToast({
				message: t('reminder_deleted_successfully')
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		}
	};

	const remindersRequiredPermissions = {
		add:
			SETTINGS_REMINDERS_PERMISSIONS.canCreateRemindersSettings()
				.requiredPermissions || [],
		deleteRestore:
			SETTINGS_REMINDERS_PERMISSIONS.canDeleteRemindersSettings()
				.requiredPermissions || [],
		edit:
			SETTINGS_REMINDERS_PERMISSIONS.canUpdateRemindersSettings()
				.requiredPermissions || []
	};

	return {
		remindersData,
		isLoading,
		isSubmitting,
		error: fetchError,
		openSelectedRemider,
		deleteReminder,
		remindersRequiredPermissions,
		isModalOpened,
		closeModal: () => {
			closeModal();
			setInitialValues(undefined);
		},
		openModal,
		onSubmit,
		initialValues
	};
};
