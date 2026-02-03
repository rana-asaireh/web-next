import {KbTruncatedText} from '@bloovo/web-core/ui';
import {convertToVariablePlaceholder} from '@core-adapter/_lib/utils/strings';
import {Box, Flex, SimpleGrid, Text} from '@mantine/core';
import {useBenefitsAndDeductionsFormCombinedTable} from '@settings/_lib/hooks/offer-settings/benefits-and-deductions/use-benefits-and-deductions-form-combined-table';
import React from 'react';
import {useTranslations} from 'use-intl';

export const BenefitsAndDeductionsFormCombinedTable = (): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const availableVariables = useBenefitsAndDeductionsFormCombinedTable();
	const salaryToBeOfferedVariable = convertToVariablePlaceholder({value: 'salary to be offered'});

	return (
		<SimpleGrid cols={{base: 1, md: 2}} spacing="lg" verticalSpacing="xs" mt="lg">
			<Text c="black" fw="bold" visibleFrom="md">
				{t('benefit_name')}
			</Text>
			<Text c="black" fw="bold" visibleFrom="md">
				{t('variable_name')}
			</Text>

			{/* Salary to be offered row */}
			<Box bdrs="md" p="sm" bg="primary.1">
				<Flex gap="xs" wrap="wrap">
					<Text fw={600} c="black" hiddenFrom="md">
						{t('benefit_name')}:
					</Text>
					<KbTruncatedText textSchema={{c: 'black'}} tooltipText={t('salary_to_be_offered')}>
						{t('salary_to_be_offered')}
					</KbTruncatedText>
				</Flex>
			</Box>
			<Box bdrs="md" p="sm" bg="primary.1">
				<Flex gap="xs" wrap="wrap">
					<Text fw={600} c="black" hiddenFrom="md">
						{t('variable_name')}:
					</Text>
					<KbTruncatedText
						textSchema={{c: 'black', style: {direction: 'ltr'}}}
						tooltipSchema={{dir: 'ltr'}}
						tooltipText={salaryToBeOfferedVariable}
					>
						{salaryToBeOfferedVariable}
					</KbTruncatedText>
				</Flex>
			</Box>

			{/* Dynamic variables from all benefit types */}
			{availableVariables.map((item, index) => (
				<React.Fragment key={index}>
					<Box bdrs="md" p="sm" bg="primary.1">
						<Flex gap="xs" wrap="wrap">
							<Text fw={600} c="black" hiddenFrom="md">
								{t('benefit_name')}:
							</Text>
							<KbTruncatedText textSchema={{c: 'black'}} tooltipText={item.name}>
								{item.name}
							</KbTruncatedText>
						</Flex>
					</Box>
					<Box bdrs="md" p="sm" bg="primary.1">
						<Flex gap="xs" wrap="wrap">
							<Text fw={600} c="black" hiddenFrom="md">
								{t('variable_name')}:
							</Text>
							<KbTruncatedText textSchema={{c: 'black'}} tooltipText={item.variable}>
								{item.variable}
							</KbTruncatedText>
						</Flex>
					</Box>
				</React.Fragment>
			))}
		</SimpleGrid>
	);
};
