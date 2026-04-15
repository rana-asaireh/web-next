'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Card, Grid, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbCardActionButton, KbCopy} from '@bloovo/web-core/ui';
import {isClient} from '@bloovo/web-core/utils';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {IconLink} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const CareerFairEventShare = ({eventId = ''}: {eventId?: string}): React.ReactElement => {
	const t = useTranslations('career_fair_event');
	const shareUrl = eventId
		? `${isClient ? window.location.origin : ''}${CAREER_FAIR_EVENTS_ROUTES.REGISTRATION.replace('[id]', eventId)}`
		: '';
	const [openedShareLink, {open: openShareLink, close: closeShareLink}] = useDisclosure(false);

	return (
		<>
			<KbCardActionButton icon={IconLink} color={LAYOUT_COLORS.BLACK} onClick={openShareLink} />

			<KbModal
				opened={openedShareLink}
				onCloseModal={closeShareLink}
				modalSchema={{
					title: t('copy_url'),
					type: 'info',
					closeIcon: true
				}}
			>
				<Grid gutter="md" justify="center">
					<Card withBorder my="md">
						<Text dir="ltr" size="sm" className="text-wrap">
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
		</>
	);
};

export default CareerFairEventShare;
