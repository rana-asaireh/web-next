'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Box, Grid, Text} from '@mantine/core';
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
			allowedUserTypes={[]}
			modalSchema={{
				title: t('copy_url_title'),
				type: 'info',
				closeIcon: true
			}}
		>
			<Grid gutter="md" justify="center">
				<Box bd="1px solid misc.8" bdrs="md" p="md" my={'md'}>
					<Text size="sm" className="text-wrap">
						{shareUrl}
					</Text>
				</Box>
				<KbCopy
					bdrs="md"
					colorLabel={'#fff'}
					bg={'var(--mantine-primary-color-filled)'}
					align={'center'}
					label={t('copy_url_title')}
					variable={shareUrl}
				/>
			</Grid>
		</KbModal>
	);
};

export default CareerFairEventShareModal;
