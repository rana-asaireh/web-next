'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid, InputError} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useBenefitsAndDeductionsForm} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-form';
import {BenefitsAndDeductionsFormMainInputs} from './benefits-and-deductions-form-main-inputs';
import {BenefitsAndDeductionsFormBenefitsSection} from './benefits-and-deductions-form-benefits-section';
import {IBenefitItem, ISalaryScaleLevel} from '@settings/_lib/models/benefits-and-deductions.interface';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';

export const BenefitsAndDeductionsForm = ({
	benefitData,
	salaryScaleLevels
}: {
	benefitData?: IBenefitItem;
	salaryScaleLevels: ISalaryScaleLevel[];
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {form, isSubmitting, onSubmit} = useBenefitsAndDeductionsForm({
		benefitData,
		salaryScaleLevels
	});
	const createUpdatePermissions = !!benefitData
		? BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canUpdateBenefitsAndDeductions()
		: BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canCreateBenefitsAndDeductions();
	const submitLabel = benefitData ? t('update_benefits') : t('create_new_benefits');

	return (
		<FormProvider {...form}>
			<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					<Grid.Col span={{base: 12, xl: 3}}>
						<BenefitsAndDeductionsFormMainInputs salaryScaleLevels={salaryScaleLevels} />
					</Grid.Col>
					<Grid.Col span={{base: 12, xl: 9}} h="fit-content">
						<KbListPrimaryCard>
							<BenefitsAndDeductionsFormBenefitsSection
								submitButton={
									<KbProtected {...createUpdatePermissions}>
										<KbButton
											schema={{
												label: submitLabel,
												type: 'submit',
												fullWidth: false,
												loading: isSubmitting
											}}
										/>
									</KbProtected>
								}
							/>
							<InputError size="md" id="benefits" />
						</KbListPrimaryCard>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};
