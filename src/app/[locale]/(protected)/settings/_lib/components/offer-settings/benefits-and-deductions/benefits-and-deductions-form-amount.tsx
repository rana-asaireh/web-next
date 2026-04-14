'use client';

import React from 'react';
import {Stack, Group, Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useBenefitsFieldArray} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-field-array';
import {BenefitsAndDeductionsFormAddNewBenefit} from './benefits-and-deductions-form-add-new-benefit';
import {BenefitsAndDeductionsFormBenefitsNameInputs} from './benefits-and-deductions-form-benefits-name-inputs';
import {getBenefitAmountInputSchema} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {BENEFIT_TYPES} from '@settings/_lib/constants/benefits-and-deductions.constant';

export const BenefitsAndDeductionsFormAmount = ({
	submitButton
}: {
	submitButton: React.ReactNode;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {fields, hasBenefits, handleAddBenefit, handleRemoveBenefit} = useBenefitsFieldArray('amount');

	return !hasBenefits ? (
		<BenefitsAndDeductionsFormAddNewBenefit
			benefitType={BENEFIT_TYPES.AMOUNT}
			submitButton={submitButton}
			onAdd={handleAddBenefit}
		/>
	) : (
		<Stack gap="lg" mt="md">
			{fields.map((field, index) => {
				const namePrefix = `benefits.amount.${index}`;

				return (
					<BenefitsAndDeductionsFormBenefitsNameInputs
						key={field.id}
						fieldArrayIndex={index}
						namePrefix={namePrefix}
						onRemove={handleRemoveBenefit}
					>
						<Box w={{base: '100%', md: '50%', lg: '40%'}}>
							<KbInputsRenderer inputSchema={getBenefitAmountInputSchema({t, namePrefix})} />
						</Box>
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
