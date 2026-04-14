import {KbButton} from '@bloovo/web-core/ui';
import {Box, Divider, Stack, Text} from '@mantine/core';
import {useBenefitsAndDeductionsFormSubBenefits} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-form-sub-benefits';
import {useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {BenefitsAndDeductionsFormPercentageSubBenefitsItem} from './benefits-and-deductions-form-percentage-sub-benefits-item';
import BenefitsAndDeductionsFormPercentageWarningMessage from './benefits-and-deductions-form-percentage-warning-message';

export const BenefitsAndDeductionsFormPercentageSubBenefits = ({benefitIndex}: {benefitIndex: number}): ReactNode => {
	const t = useTranslations('benefits_and_deductions');
	const {fields, hasSubBenefits, handleAddSubBenefit, handleRemoveSubBenefit} =
		useBenefitsAndDeductionsFormSubBenefits({
			benefitIndex
		});

	return (
		<Stack gap="sm" mt="md">
			<BenefitsAndDeductionsFormPercentageWarningMessage
				hasBenefits={hasSubBenefits}
				benefitPercentageItemIndex={benefitIndex}
			/>
			{hasSubBenefits && (
				<Stack gap="lg" mb="lg">
					<Text c="black" fw="bold">
						{t('sub_benefits')}
					</Text>
					<Divider />
				</Stack>
			)}
			{fields.map((field, index) => {
				const namePrefix = `benefits.percentage.${benefitIndex}.sub_benefits.${index}`;
				const isLastItem = index === fields.length - 1;

				return (
					<React.Fragment key={field.id}>
						<BenefitsAndDeductionsFormPercentageSubBenefitsItem
							fieldArrayIndex={index}
							namePrefix={namePrefix}
							onRemove={handleRemoveSubBenefit}
						/>
						{!isLastItem && <Divider mb="md" mt="lg" />}
					</React.Fragment>
				);
			})}

			<Divider my="lg" />
			<Box mb="lg">
				<KbButton
					schema={{
						label: t('add_sub_benefit'),
						variant: 'light',
						fullWidth: false
					}}
					onClick={handleAddSubBenefit}
				/>
			</Box>
		</Stack>
	);
};
