'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Card, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbCopy} from '@bloovo/web-core/ui';
import {isClient} from '@bloovo/web-core/utils';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';

const CareerFairEventShareModal = ({
	opened,
	onClose,
	eventId
}: {
	opened: boolean;
	eventId: string;
	onClose: () => void;
}): React.ReactElement => {
	const t = useTranslations('career_fair_events');
	const shareUrl = eventId
		? `${isClient ? window.location.origin : ''}${CAREER_FAIR_EVENTS_ROUTES.REGISTRATION.replace('[id]', eventId)}`
		: '';

	return (
		<KbModal
			opened={opened}
			onCloseModal={onClose}
			modalSchema={{
				title: t('copy_url'),
				type: 'info',
				closeIcon: true
			}}
		>
			<Grid gutter="md" justify="center">
				<Card withBorder my="md">
					<Text size="sm" className="text-wrap">
						{shareUrl}
					</Text>
				</Card>
				<KbCopy
					bdrs="md"
					colorLabel="white"
					bg="primary"
					align="center"
					label={t('copy_url')}
					variable={shareUrl}
				/>
			</Grid>
		</KbModal>
	);
};

export default CareerFairEventShareModal;
