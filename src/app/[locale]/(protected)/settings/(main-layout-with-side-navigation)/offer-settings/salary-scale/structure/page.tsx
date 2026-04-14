'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import SalaryScaleStructureForm from '@settings/_lib/components/offer-settings/salary-scale-structure/salary-scale-structure-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SalaryScaleDownloadImportHeader} from '@settings/_lib/components/offer-settings/salary-scale-structure/salary-scale-download-import-header';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

/**
 * SalaryScaleStructure page component.
 * Manages the salary scale levels configuration with dynamic form fields.
 *
 * @returns {ReactNode} The rendered page component.
 */
const SalaryScaleStructure = (): ReactNode => {
	const t = useTranslations('salary_scale_structure');

	return (
		<>
			<SalaryScaleDownloadImportHeader />
			<KbListPrimaryCard>
				<KbBackWithTitle title={t('update_levels')} />
				<SalaryScaleStructureForm />
			</KbListPrimaryCard>
		</>
	);
};

export default SalaryScaleStructure;
