'use client';

import React from 'react';
import {Stack, Text, ActionIcon, Flex} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useWatch} from 'react-hook-form';

export const BenefitsAndDeductionsFormAddNewBenefit = ({
	benefitType,
	submitButton,
	onAdd
}: {
	benefitType: string;
	submitButton: React.ReactNode;
	onAdd: () => void;
}): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	// show submit button only if there are existing benefits
	const hasBenefits = useWatch({
		name: 'benefits',
		compute: (benefits) => {
			return Object.keys(benefits || {}).some((key) => benefits[key]?.length > 0);
		}
	});

	return (
		<>
			<Stack align="center" justify="center" py="xl" gap="sm">
				<ActionIcon
					mt="lg"
					variant="outline"
					color="misc.2"
					size={115}
					radius="100%"
					onClick={onAdd}
					aria-label={t('add_variable', {variable: t(benefitType)})}
				>
					<IconPlus color="var(--mantine-color-misc-2)" stroke={2} size={40} />
				</ActionIcon>
				<Text c="black">{t('add_variable', {variable: t(benefitType)})}</Text>
			</Stack>
			{hasBenefits && (
				<Flex mt="xl" justify="flex-end">
					{submitButton}
				</Flex>
			)}
		</>
	);
};
