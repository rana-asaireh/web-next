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
	IReminder,
	IReminderFormModal,
	IReminderFormModalReturns
} from '@settings/_lib/models/reminders.interface';
import {useEffect} from 'react';
import {prepareFormData} from '@bloovo/web-core/utils';

export const useReminderFormModal = ({
	initialValues,
	getRemindersActionsList,
	selectedAction,
	opened
}: IReminderFormModal): IReminderFormModalReturns => {
	const t = useTranslations('reminders');
	const actionSchema = getActionSchema({t});
	const startFromSchema = getStartFromSchema({t});
	const repeatSchema = getRepeatSchema({t});
	const limitSchema = getLimitSchema({t});

	const inputSchema = [
		...actionSchema,
		...startFromSchema,
		...repeatSchema,
		...limitSchema
	];
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const lang = local.toUpperCase() as LANGUAGES_ABBREVIATION;
	const methods = useZodForm<IReminder>({
		inputSchema
	});
	const title = initialValues ? t('update_reminder') : t('set_reminder');
	const submitLabel = initialValues ? t('save_changes') : t('submit');
	const selectedActionId = methods.watch('action');

	useEffect(() => {
		if (initialValues) {
			prepareFormData(initialValues, local, '');
			methods.reset(initialValues);
			methods.clearErrors();
		} else {
			methods.reset({});
		}
	}, [initialValues, local, methods, opened]);

	useEffect(() => {
		getRemindersActionsList({actionId: String(selectedActionId)});
	}, [getRemindersActionsList, selectedActionId]);

	return {
		title,
		submitLabel,
		selectedActionDescription:
			selectedAction?.translations?.[lang]?.description,
		methods,
		limitSchema,
		repeatSchema,
		actionSchema,
		startFromSchema
	};
};
