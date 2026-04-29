'use client';

import React from 'react';
import {Stack, Group, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useBenefitsFieldArray} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-field-array';
import {BenefitsAndDeductionsFormAddNewBenefit} from './benefits-and-deductions-form-add-new-benefit';
import {BenefitsAndDeductionsFormBenefitsNameInputs} from './benefits-and-deductions-form-benefits-name-inputs';
import {getBenefitPercentageInputSchema} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {BENEFIT_TYPES} from '@settings/_lib/constants/benefits-and-deductions.constant';
import BenefitsAndDeductionsFormPercentageWarningMessage from './benefits-and-deductions-form-percentage-warning-message';
import {BenefitsAndDeductionsFormPercentageSubBenefits} from './benefits-and-deductions-form-percentage-sub-benefits';

export const BenefitsAndDeductionsFormPercentage = ({
	submitButton
}: {
	submitButton: React.ReactNode;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {fields, hasBenefits, handleAddBenefit, handleRemoveBenefit} = useBenefitsFieldArray('percentage');

	return !hasBenefits ? (
		<BenefitsAndDeductionsFormAddNewBenefit
			benefitType={BENEFIT_TYPES.PERCENTAGE}
			submitButton={submitButton}
			onAdd={handleAddBenefit}
		/>
	) : (
		<Stack gap="xs" mt="md">
			<BenefitsAndDeductionsFormPercentageWarningMessage hasBenefits={hasBenefits} />
			{fields.map((field, index) => {
				const namePrefix = `benefits.percentage.${index}`;

				return (
					<BenefitsAndDeductionsFormBenefitsNameInputs
						key={field.id}
						fieldArrayIndex={index}
						onRemove={handleRemoveBenefit}
						namePrefix={namePrefix}
					>
						<Box w={{base: '100%', md: '50%', lg: '40%'}}>
							<KbInputsRenderer inputSchema={getBenefitPercentageInputSchema({t, namePrefix})} />
						</Box>
						<BenefitsAndDeductionsFormPercentageSubBenefits benefitIndex={index} />
					</BenefitsAndDeductionsFormBenefitsNameInputs>
				);
			})}
			<Group gap="sm" justify="flex-end" mt="lg">
				<KbButton
					schema={{
						label: t('add_more'),
						variant: 'outline',
						fullWidth: false
					}}
					onClick={handleAddBenefit}
				/>
				{submitButton}
			</Group>
		</Stack>
	);
};
