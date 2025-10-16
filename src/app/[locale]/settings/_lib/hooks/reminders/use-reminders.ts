'use client';

import {useState} from 'react';
import {useSWRConfig} from 'swr';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {REMINDERS_API_LINKS} from '../../constants/api';
import {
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

export const useReminders = (): IReminderData => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [initialValues, setInitialValues] = useState<IReminder | undefined>(
		undefined
	);
	const t = useTranslations('reminders');
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const {mutate} = useSWRConfig();
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();

	const {
		data: remindersData,
		isLoading,
		error: fetchError
	} = useKbFetch<IReminderReturns>({
		url: `${REMINDERS_API_LINKS.REMINDERS_LIST_API}${queryString}`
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
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			await mutate(REMINDERS_API_LINKS.REMINDERS_LIST_API);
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
			await mutate(REMINDERS_API_LINKS.REMINDERS_LIST_API);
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
