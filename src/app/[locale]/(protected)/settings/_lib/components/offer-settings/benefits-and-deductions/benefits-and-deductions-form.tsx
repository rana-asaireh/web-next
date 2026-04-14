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
import {handleFormErrors} from '@bloovo/web-core/error';

export const BenefitsAndDeductionsForm = ({
	benefitData,
	salaryScaleLevels
}: {
	benefitData?: IBenefitItem;
	salaryScaleLevels: ISalaryScaleLevel[];
}): React.ReactElement => {
	const {form, submitButtonPermission, submitLabel, onSubmit} = useBenefitsAndDeductionsForm({
		benefitData
	});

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
									<KbProtected {...submitButtonPermission}>
										<KbButton
											schema={{
												label: submitLabel,
												type: 'submit',
												fullWidth: false,
												loading: form.formState.isSubmitting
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
