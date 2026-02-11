'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconDownload} from '@tabler/icons-react';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import {useQrCode} from '@career/_lib/hooks/career-fair-events-list/use-qr-code';

const CareerFairEventQrModal = ({
	opened,
	qrUrl,
	onClose
}: {
	opened: boolean;
	qrUrl: string;
	onClose: () => void;
}): React.ReactElement => {
	const t = useTranslations('career_fair_events');
	const {qrSource, handleDownload} = useQrCode({qrUrl});

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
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
	);
};

export default CareerFairEventQrModal;
