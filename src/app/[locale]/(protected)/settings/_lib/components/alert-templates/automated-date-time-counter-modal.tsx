'use client';

import {ReactNode} from 'react';
import {SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import KbCounter from '@core-adapter/_lib/components/kb-counter/kb-counter';
import {IDateTimeCounterModalProps} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {useAutomatedDateTimeCounterModal} from '@settings/_lib/hooks/alert-templates/use-automated-date-time-counter-modal';

const AutomatedDateTimeCounterModal = ({
	opened,
	initialDays = 0,
	initialHours = 0,
	onClose,
	onSubmit
}: IDateTimeCounterModalProps): ReactNode => {
	const t = useTranslations('alert_templates');
	const {days, hours, handleSubmit, handleClose, incrementDays, decrementDays, incrementHours, decrementHours} =
		useAutomatedDateTimeCounterModal({initialDays, initialHours, onSubmit, onClose});

	return (
		<KbModal
			modalSchema={{
				title: t('configure_timing_for_email'),
				submitLabel: t('submit'),
				type: 'submit',
				closeIcon: true
			}}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={handleSubmit}
			setOpened={handleClose}
		>
			<SimpleGrid cols={1}>
				<KbCounter
					label={t('days')}
					value={days}
					min={0}
					onIncrement={incrementDays}
					onDecrement={decrementDays}
				/>
				<KbCounter
					label={t('hours')}
					value={hours}
					min={0}
					max={23}
					onIncrement={incrementHours}
					onDecrement={decrementHours}
				/>
			</SimpleGrid>
		</KbModal>
	);
};

export default AutomatedDateTimeCounterModal;
