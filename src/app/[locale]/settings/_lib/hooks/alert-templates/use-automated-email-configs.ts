import {useDisclosure} from '@mantine/hooks';
import {useCallback} from 'react';
import {useWatch, UseFormReturn} from 'react-hook-form';
import {
	IEmailTemplateFormData,
	IUseAutomatedEmailConfigs
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useAutomatedEmailConfigs = ({
	onDateTimeSubmit,
	methods
}: {
	onDateTimeSubmit: (values: {days: number; hours: number}) => void;
	methods: UseFormReturn<IEmailTemplateFormData>;
}): IUseAutomatedEmailConfigs => {
	const [isModalOpen, {open, close}] = useDisclosure(false);
	const scheduleEmailEnabled = useWatch({control: methods.control, name: 'schedule_email_enabled'});
	const scheduleEmailConfig = useWatch({control: methods.control, name: 'schedule_email_config'});
	const emailScheduleLabel = scheduleEmailConfig
		? `${scheduleEmailConfig.days}d, ${scheduleEmailConfig.hours}hr`
		: '';

	const handleDateTimeSubmit = useCallback(
		(values: {days: number; hours: number}) => {
			onDateTimeSubmit(values);
			close();
		},
		[onDateTimeSubmit, close]
	);

	return {
		isModalOpen,
		scheduleEmailEnabled,
		scheduleEmailConfig,
		emailScheduleLabel,
		openModal: open,
		closeModal: close,
		handleDateTimeSubmit
	};
};
