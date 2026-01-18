'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import SalaryScaleStructureForm from '@settings/_lib/components/offer-settings/salary-scale-structure/salary-scale-structure-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {DownloadImportTemplate} from '@core-adapter/_lib/components/download-import-templete/download-import-template';
import {getSalaryScaleStructureSchema} from '@settings/_lib/utils/offer-settings/salary-scale-level-schema';
import {useSalaryScaleDownloadImport} from '@settings/_lib/hooks/offer-settings/use-salary-scale-download-import';

/**
 * SalaryScaleStructure page component.
 * Manages the salary scale levels configuration with dynamic form fields.
 *
 * @returns {ReactNode} The rendered page component.
 */
const SalaryScaleStructure = (): ReactNode => {
	const t = useTranslations('salary_scale_structure');
	const inputSchema = getSalaryScaleStructureSchema({t});

	const {downloadTemplate, startDownload, importHandler, startImport, error, resetErrors} =
		useSalaryScaleDownloadImport();

	return (
		<>
			<DownloadImportTemplate
				downloadLabel={t('download_template')}
				importLabel={t('import_salary_scale_structure')}
				importHandler={importHandler}
				onClickDownload={downloadTemplate}
				inputSchema={inputSchema}
				isSubmitting={startImport}
				importModalTitle={t('import_salary_scale_structure')}
				startDownload={startDownload}
				error={error}
				resetErrors={resetErrors}
			/>
			<KbListPrimaryCard schema={{shadow: 'none', p: 'lg', radius: 'lg', bd: 'none'}}>
				<KbBackWithTitle title={t('update_levels')} />
				<SalaryScaleStructureForm />
			</KbListPrimaryCard>
		</>
	);
};

export default SalaryScaleStructure;
