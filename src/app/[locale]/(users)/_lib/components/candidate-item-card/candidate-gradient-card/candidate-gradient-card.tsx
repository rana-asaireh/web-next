import React, {ReactNode} from 'react';
import {Flex, Text} from '@mantine/core';
import {KbGradientCard} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const CandidateGradientCard = ({
	label,
	value,
	children
}: {
	label: string;
	value?: string;
	children?: ReactNode;
}): ReactNode => {
	return (
		<KbGradientCard
			mantineGradient={{
				from: 'primary.1',
				to: 'rgba(240,239,250,0)',
				deg: 90
			}}
			p={14}
			px="md"
			bdrs="lg"
			w="100%"
		>
			<Flex justify="space-between" align="center" gap="md">
				<Text c={LAYOUT_COLORS.SUB_HEADING}>{label}</Text>
				{children ? (
					children
				) : (
					<Text fw="500" c={LAYOUT_COLORS.HEADING}>
						{value || '-'}
					</Text>
				)}
			</Flex>
		</KbGradientCard>
	);
};

export default CandidateGradientCard;
