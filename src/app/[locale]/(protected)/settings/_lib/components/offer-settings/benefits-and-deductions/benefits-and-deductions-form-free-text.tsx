'use client';

import React from 'react';
import {Stack, Group} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useBenefitsFieldArray} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-field-array';
import {BenefitsAndDeductionsFormAddNewBenefit} from './benefits-and-deductions-form-add-new-benefit';
import {BENEFIT_TYPES} from '@settings/_lib/constants/benefits-and-deductions.constant';
import {BenefitsAndDeductionsFormBenefitsNameInputs} from './benefits-and-deductions-form-benefits-name-inputs';

export const BenefitsAndDeductionsFormFreeText = ({
	submitButton
}: {
	submitButton: React.ReactElement;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {fields, hasBenefits, handleAddBenefit, handleRemoveBenefit} = useBenefitsFieldArray('free_text');

	return !hasBenefits ? (
		<BenefitsAndDeductionsFormAddNewBenefit
			benefitType={BENEFIT_TYPES.FREE_TEXT}
			submitButton={submitButton}
			onAdd={handleAddBenefit}
		/>
	) : (
		<Stack gap="lg" mt="md">
			{fields.map((field, index) => (
				<BenefitsAndDeductionsFormBenefitsNameInputs
					key={field.id}
					fieldArrayIndex={index}
					onRemove={handleRemoveBenefit}
					namePrefix={`benefits.free_text.${index}`}
				/>
			))}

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
