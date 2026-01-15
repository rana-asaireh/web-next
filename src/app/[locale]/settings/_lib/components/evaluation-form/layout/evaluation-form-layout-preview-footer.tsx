'use client';

import React from 'react';
import {Box, Group} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPrinter} from '@tabler/icons-react';

import {AverageScore} from '../average-score';

export const EvaluationFormLayoutPreviewFooter = ({
	currentScore = 0,
	onPrint
}: {
	currentScore?: number;
	onPrint: () => void;
}): React.ReactElement => {
	const t = useTranslations('evaluation_form_layout');

	return (
		<Group w={`100%`} gap="sm" align="center">
			<Box
				bg="white"
				px="md"
				py="xs"
				style={{
					borderRadius: 'var(--mantine-radius-md)',
					border: '1px solid var(--mantine-color-gray-3)',
					display: 'flex',
					alignItems: 'center',
					height: '36px'
				}}
			>
				<AverageScore currentScore={currentScore} />
			</Box>
			<Box style={{height: '36px', display: 'flex', alignItems: 'center'}}>
				<KbButton
					schema={{
						label: t('print'),
						variant: 'light',
						leftSection: <IconPrinter size={20} stroke={2} />
					}}
					onClick={onPrint}
				/>
			</Box>
		</Group>
	);
};
