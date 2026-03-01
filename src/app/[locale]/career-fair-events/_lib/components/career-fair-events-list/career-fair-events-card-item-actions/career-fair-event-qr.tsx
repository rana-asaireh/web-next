'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconDownload, IconQrcode} from '@tabler/icons-react';
import {KbButton, KbCardActionButton, KbImage} from '@bloovo/web-core/ui';
import {useQrCode} from '@career/_lib/hooks/career-fair-events-list/use-qr-code';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useDisclosure} from '@mantine/hooks';

const CareerFairEventQr = ({eventId = ''}: {eventId?: string}): React.ReactElement => {
	const t = useTranslations('career_fair_events');
	const {qrSource, handleDownload} = useQrCode({eventId});
	const [openedQrCode, {open: openQrCode, close: closeQrCode}] = useDisclosure(false);

	return (
		<>
			<KbCardActionButton icon={IconQrcode} color={LAYOUT_COLORS.BLACK} onClick={openQrCode} />
			<KbModal
				opened={openedQrCode}
				onCloseModal={closeQrCode}
				modalSchema={{
					title: t('qr_code'),
					type: 'info',
					closeIcon: true
				}}
			>
				<Flex direction="column" align="center" gap="md">
					{qrSource && (
						<KbImage
							schema={{
								src: qrSource,
								width: 180,
								height: 180
							}}
						/>
					)}
					<KbButton
						schema={{
							label: t('download_qr_code'),
							fullWidth: false,
							leftSection: <IconDownload />,
							disabled: !qrSource
						}}
						onClick={handleDownload}
					/>
				</Flex>
			</KbModal>
		</>
	);
};

export default CareerFairEventQr;
