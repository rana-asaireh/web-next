'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';

const JobSettingsPage = (): ReactNode => {
	const t = useTranslations('side_navigation');

	return <KbBackWithTitle title={t('job_settings')} />;
};

export default JobSettingsPage;
