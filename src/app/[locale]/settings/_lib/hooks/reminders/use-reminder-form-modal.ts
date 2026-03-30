import {useLocale, useTranslations} from 'next-intl';
import {
	getActionSchema,
	getLimitSchema,
	getRepeatSchema,
	getStartFromSchema
} from '@settings/_lib/utils/reminder-schema';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IActionData,
	IReminder,
	IReminderFormModal,
	IReminderFormModalReturns
} from '@settings/_lib/models/reminders.interface';
import {useCallback, useEffect, useState} from 'react';
import {prepareFormData} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {REMINDERS_API_LINKS} from '@settings/_lib/constants/api';
import {useWatch} from 'react-hook-form';

export const useReminderFormModal = ({initialValues, opened}: IReminderFormModal): IReminderFormModalReturns => {
	const t = useTranslations('reminders');
	const startFromSchema = getStartFromSchema({t});
	const repeatSchema = getRepeatSchema({t});
	const limitSchema = getLimitSchema({t});

	const local = useLocale() as LANGUAGES_ABBREVIATION;

	const title = initialValues ? t('update_reminder') : t('set_reminder');
	const submitLabel = initialValues ? t('save_changes') : t('submit');
	const {data: remindersActionList} = useKbFetch<IActionData[]>({
		url: `${REMINDERS_API_LINKS.REMINDERS_ACTIONS_API}`
	});
	const actionSchema = getActionSchema({t, remindersActionList, locale: local});
	const inputSchema = [...actionSchema, ...startFromSchema, ...repeatSchema, ...limitSchema];
	const methods = useZodForm<IReminder>({
		inputSchema
	});
	const selectedActionId = useWatch({control: methods.control, name: 'action'});

	const [selectedAction, setSelectedAction] = useState<IActionData>();

	useEffect(() => {
		if (initialValues) {
			prepareFormData(initialValues, local, '');
			methods.reset(initialValues);
			methods.clearErrors();
		} else {
			methods.reset({
				enabled: true
			});
		}
	}, [initialValues, local, methods, opened]);

	const getRemindersActionsList = useCallback(
		({actionId}: {actionId: string}) => {
			setSelectedAction(remindersActionList?.find((action) => action._id === actionId) || undefined);
		},
		[remindersActionList]
	);

	useEffect(() => {
		getRemindersActionsList({actionId: String(selectedActionId)});
	}, [getRemindersActionsList, selectedActionId]);

	return {
		title,
		submitLabel,
		selectedActionDescription: selectedAction,
		methods,
		limitSchema,
		repeatSchema,
		actionSchema,
		startFromSchema
	};
};
