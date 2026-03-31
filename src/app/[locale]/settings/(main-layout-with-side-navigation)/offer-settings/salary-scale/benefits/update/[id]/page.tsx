'use client';

import React from 'react';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import BenefitsAndDeductionsFormLoading from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-loading';
import {BenefitsAndDeductionsForm} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form';
import {useBenefitsAndDeductionsPrepareFormData} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-prepare-form-data';
import {useParams} from 'next/navigation';

const BenefitsAndDeductionsUpdatePage = (): React.ReactElement => {
	const {id} = useParams<{id: string}>();
	const {salaryScaleLevels, isLoading, benefitData} = useBenefitsAndDeductionsPrepareFormData({benefitId: id});
	const t = useTranslations('benefits_and_deductions');

	return isLoading ? (
		<BenefitsAndDeductionsFormLoading />
	) : (
		<>
			<KbBackWithTitle
				title={t('update_benefits')}
				withBack
				withLocale
				route={BENEFITS_AND_DEDUCTIONS_ROUTES.LIST}
			/>
			<BenefitsAndDeductionsForm benefitData={benefitData} salaryScaleLevels={salaryScaleLevels} />
		</>
	);
};

export default BenefitsAndDeductionsUpdatePage;
