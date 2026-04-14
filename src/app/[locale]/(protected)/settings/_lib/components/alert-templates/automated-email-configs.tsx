import {Stack, SimpleGrid, TextInput} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AutomatedDateTimeCounterModal from './automated-date-time-counter-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useAutomatedEmailConfigs} from '@settings/_lib/hooks/alert-templates/use-automated-email-configs';
import {AutomatedEmailConfigsProps} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {ReactNode} from 'react';

const AutomatedEmailConfigs = ({
	automatedEmailToggleSchema,
	emailTimingSchema,
	referencePointSchema,
	methods,
	onDateTimeSubmit
}: AutomatedEmailConfigsProps): ReactNode => {
	const t = useTranslations('alert_templates');
	const {
		isModalOpen,
		scheduleEmailEnabled,
		emailScheduleLabel,
		scheduleEmailConfig,
		openModal,
		closeModal,
		handleDateTimeSubmit
	} = useAutomatedEmailConfigs({onDateTimeSubmit, methods});

	return (
		<>
			<Stack gap="md">
				<KbInputsRenderer inputSchema={automatedEmailToggleSchema} />
				{scheduleEmailEnabled && (
					<SimpleGrid cols={{base: 1, sm: 3}}>
						<KbInputsRenderer inputSchema={emailTimingSchema} />
						<KbInputsRenderer inputSchema={referencePointSchema} />
						<TextInput
							label={t('configure_timing_for_email')}
							value={emailScheduleLabel}
							readOnly
							onClick={openModal}
							styles={{input: {cursor: 'pointer'}}}
						/>
					</SimpleGrid>
				)}
			</Stack>
			<AutomatedDateTimeCounterModal
				opened={isModalOpen}
				initialDays={scheduleEmailConfig?.days}
				initialHours={scheduleEmailConfig?.hours}
				onClose={closeModal}
				onSubmit={handleDateTimeSubmit}
			/>
		</>
	);
};

export default AutomatedEmailConfigs;
