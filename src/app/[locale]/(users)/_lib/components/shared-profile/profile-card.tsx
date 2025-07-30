import React from 'react';
import {Card, Text, Stack} from '@mantine/core';
import {KbImage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useScreen} from '@bloovo/web-core/hooks';
import {IProfileCardProps} from '@users/_lib/models/shared-profile.interface';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

export const ProfileCard: React.FC<IProfileCardProps> = ({
	sharedProfileCardInfo
}) => {
	const {label, iconSrc, alt, onClick, url} = sharedProfileCardInfo;
	const {isSmallScreen} = useScreen();

	const card = (
		<Card
			withBorder
			w={isSmallScreen ? 161 : 220}
			h={isSmallScreen ? 102 : 150}
			bg={LAYOUT_COLORS.GRAY_1}
			radius="md"
			{...(onClick
				? {
					onClick,
					component: 'button',
					type: 'button',
					className: 'cursor-pointer'
				}
				: {})}
		>
			<Stack align="center" justify="center" h="100%" w="100%">
				<KbImage
					schema={{
						width: 36,
						height: 36,
						src: iconSrc,
						alt
					}}
				/>
				<Text mt="md" fw="bold" ta="center">
					{label}
				</Text>
			</Stack>
		</Card>
	);

	return url ? (
		<KbLink href={url} target="_blank">
			{card}
		</KbLink>
	) : (
		card
	);
};
