import {useEffect, useState} from 'react';
import QRCode from 'qrcode';
import {downloadFileByUrl, showDangerToast} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {IUseCareerFairEventQr} from '@career/_lib/models/career-fair-events.interface';

export const useQrCode = ({qrUrl}: {qrUrl: string}): IUseCareerFairEventQr => {
	const t = useTranslations('career_fair_events');
	const [qrSource, setQrSource] = useState<string>('');

	useEffect(() => {
		if (!qrUrl) {
			setQrSource('');

			return;
		}

		QRCode.toDataURL(qrUrl, {width: 400, margin: 2})
			.then(setQrSource)
			.catch(() => {
				showDangerToast({
					message: t('generate_qr_failed')
				});
			});
	}, [qrUrl, t]);

	const handleDownload = () => {
		downloadFileByUrl({fileName: 'career-fair-event-qr.png', fileUrl: qrSource});
	};

	return {
		qrSource,
		handleDownload
	};
};
