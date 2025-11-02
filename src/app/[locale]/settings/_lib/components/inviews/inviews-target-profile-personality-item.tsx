'use client';

import {Stack, Text, Title, Slider, Card} from '@mantine/core';
import {ITargetProfilePersonality} from '@settings/_lib/models/inviews.interface';
import useInviewsPersonality from '@settings/_lib/hooks/inviews/use-inviews-personality';
import {ReactNode} from 'react';

const InviewsTargetProfilePersonalityItem = ({
	personality,
	onValueChange
}: {
	personality: ITargetProfilePersonality;
	onValueChange?: (key: string, value: number) => void;
}): ReactNode => {
	const {value, level, handleValueChange} = useInviewsPersonality({
		personality,
		onValueChange
	});

	return (
		<Card withBorder shadow="sm">
			<Stack gap="sm">
				<Title order={6}>{personality.name}</Title>
				<Text size="sm">{personality?.levels?.[level]}</Text>
				<Slider
					value={value}
					mt="xl"
					min={0}
					max={100}
					size={15}
					thumbSize={30}
					labelAlwaysOn
					onChange={handleValueChange}
				/>
			</Stack>
		</Card>
	);
};

export default InviewsTargetProfilePersonalityItem;
