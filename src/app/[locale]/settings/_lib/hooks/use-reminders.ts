'use client';

import {useState} from 'react';
import {useSWRConfig} from 'swr';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {REMINDERS_API_LINKS} from '../constants/api';
import {
	IActionData,
	IReminder,
	IReminderData,
	IReminderReturns
} from '@settings/_lib/models/reminders.interface';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useDisclosure} from '@mantine/hooks';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {Errors} from '@bloovo/web-core/models';
import {useSearchParams} from 'next/navigation';

export const useReminders = (): IReminderData => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [selectedAction, setSelectedAction] = useState<IActionData>();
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

	const {data: actionList} = useKbFetch<IActionData[]>({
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
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			await mutate(REMINDERS_API_LINKS.REMINDERS_LIST_API);
			setIsSubmitting(false);
		}
	};

	const updateReminder = async ({reminderId}: {reminderId: string}) => {
		const data: IReminder = await kbFetch(
			REMINDERS_API_LINKS.REMINDERS_GET_BY_ID_API({reminderId})
		);
		setInitialValues(data);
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

	const getActionsList = async ({actionId}: {actionId: string}) => {
		setSelectedAction(
			actionList?.find((action) => action._id === actionId) || undefined
		);
	};
	const remindersRequiredPermissions = {
		add:
			SETTINGS_OFFERS_PERMISSIONS.canCreateRemindersSettingsPage()
				.requiredPermissions || [],
		deleteRestore:
			SETTINGS_OFFERS_PERMISSIONS.canDeleteRemindersSettingsPage()
				.requiredPermissions || [],
		edit:
			SETTINGS_OFFERS_PERMISSIONS.canUpdateRemindersSettingsPage()
				.requiredPermissions || []
	};

	return {
		remindersData,
		isLoading,
		isSubmitting,
		error: fetchError,
		updateReminder,
		deleteReminder,
		remindersRequiredPermissions,
		isModalOpened,
		closeModal: () => {
			closeModal();
			setInitialValues(undefined);
		},
		openModal,
		onSubmit,
		initialValues,
		getActionsList,
		selectedAction
	};
};
