'use client';

import React, {ReactNode} from 'react';
import {Flex, Text} from '@mantine/core';
import {KbGradientCard} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const GraduateGradientCard = ({label, value}: {label?: string; value?: string}): ReactNode => {
	return (
		<KbGradientCard
			mantineGradient={{
				from: 'primary.1',
				to: 'rgba(240,239,250,0)',
				deg: 90
			}}
			p="md"
			bdrs="md"
			w="100%"
		>
			<Flex justify="space-between" align="center" gap="md">
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{label}
				</Text>

				<Text size="sm" fw="bold" c={LAYOUT_COLORS.HEADING}>
					{value ? value : '-'}
				</Text>
			</Flex>
		</KbGradientCard>
	);
};

export default GraduateGradientCard;
