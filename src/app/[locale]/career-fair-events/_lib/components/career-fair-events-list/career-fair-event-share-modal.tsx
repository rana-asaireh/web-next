'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Card, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbCopy} from '@bloovo/web-core/ui';

const CareerFairEventShareModal = ({
	opened,
	shareUrl,
	onClose
}: {
	opened: boolean;
	shareUrl: string;
	onClose: () => void;
}): React.ReactElement => {
	const t = useTranslations('career_fair_events');

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			modalSchema={{
				title: t('copy_url'),
				type: 'info',
				closeIcon: true
			}}
		>
			<Grid gutter="md" justify="center">
				<Card withBorder={true} my="md">
					<Text size="sm" className="text-wrap">
						{shareUrl}
					</Text>
				</Card>
				<KbCopy
					bdrs="md"
					colorLabel="white"
					bg={'var(--mantine-primary-color-filled)'}
					align="center"
					label={t('copy_url')}
					variable={shareUrl}
				/>
			</Grid>
		</KbModal>
	);
};

export default CareerFairEventShareModal;
