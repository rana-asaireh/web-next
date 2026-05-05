'use client';

import React from 'react';
import {BenefitsAndDeductionsForm} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import {useBenefitsAndDeductionsPrepareFormData} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-prepare-form-data';
import BenefitsAndDeductionsFormLoading from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-loading';
import {Box} from '@mantine/core';

const BenefitsAndDeductionsCreatePage = (): React.ReactNode => {
	const t = useTranslations('benefits_and_deductions');
	const {salaryScaleLevels, isLoading} = useBenefitsAndDeductionsPrepareFormData();

	return isLoading ? (
		<BenefitsAndDeductionsFormLoading />
	) : (
		<Box>
			<KbBackWithTitle
				title={t('create_new_benefits')}
				withBack
				withLocale
				route={BENEFITS_AND_DEDUCTIONS_ROUTES.LIST}
			/>
			<BenefitsAndDeductionsForm salaryScaleLevels={salaryScaleLevels} />
		</Box>
	);
};

export default BenefitsAndDeductionsCreatePage;
