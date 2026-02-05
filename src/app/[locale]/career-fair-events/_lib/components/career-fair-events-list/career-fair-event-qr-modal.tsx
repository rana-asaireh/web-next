'use client';

import React, {useEffect, useState} from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import QRCode from 'qrcode';
import {IconDownload} from '@tabler/icons-react';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import {showDangerToast} from '@bloovo/web-core/utils';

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
	const [qrSource, setQrSource] = useState<string>('');

	useEffect(() => {
		if (qrUrl) {
			QRCode.toDataURL(qrUrl, {width: 400, margin: 2})
				.then(({url}: {url: string}) => {
					setQrSource(url);
				})
				.catch(() => {
					showDangerToast({
						message: t('generate_qr_failed')
					});
				});
		}
	}, [qrUrl]);

	const handleDownload = () => {
		if (qrSource) {
			const link = document.createElement('a');
			link.href = qrSource;
			link.download = 'career-fair-event-qr.png';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
	};

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onCloseModal={onClose}
			allowedUserTypes={[]}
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
						type: 'submit',
						disabled: !qrSource,
						onClick: {handleDownload}
					}}
				></KbButton>
			</Flex>
		</KbModal>
	);
};

export default CareerFairEventQrModal;
