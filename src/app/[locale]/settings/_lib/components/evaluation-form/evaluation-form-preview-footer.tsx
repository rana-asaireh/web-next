'use client';

import React from 'react';
import {Box, Flex, Group} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPrinter} from '@tabler/icons-react';
import {AverageScore} from '@settings/_lib/components/evaluation-form/average-score';

export const EvaluationFormPreviewFooter = ({
	currentScore = 0,
	handlePrint
}: {
	currentScore?: number;
	handlePrint: () => void;
}): React.ReactElement => {
	const t = useTranslations('evaluation_form');

	return (
		<Group flex="1" gap="sm" align="center">
			<Flex align="center" h="36px" bg="#ffffff" px="md" py="xs" bdrs="md">
				<AverageScore currentScore={currentScore} />
			</Flex>
			<Box>
				<KbButton
					schema={{
						label: t('print'),
						variant: 'light',
						leftSection: <IconPrinter size={20} stroke={2} />
					}}
					onClick={handlePrint}
				/>
			</Box>
		</Group>
	);
};
