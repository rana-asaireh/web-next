import {useEffect, useState} from 'react';
import QRCode from 'qrcode';
import {downloadFile, isClient, showDangerToast} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {IUseCareerFairEventQr} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';

export const useQrCode = ({eventId}: {eventId: string}): IUseCareerFairEventQr => {
	const t = useTranslations('career_fair_events');
	const [qrSource, setQrSource] = useState<string>('');

	useEffect(() => {
		if (!eventId) {
			return;
		}
		const qrUrl = eventId
			? `${isClient ? window.location.origin : ''}${CAREER_FAIR_EVENTS_ROUTES.REGISTRATION.replace('[id]', eventId)}`
			: '';
		QRCode.toDataURL(qrUrl, {width: 400, margin: 2})
			.then(setQrSource)
			.catch(() => {
				showDangerToast({
					message: t('generate_qr_failed')
				});
			});
	}, [eventId]);

	const handleDownload = async () => {
		await downloadFile({fileName: 'career-fair-event-qr.png', fileUrl: qrSource});
	};

	return {
		qrSource,
		handleDownload
	};
};
