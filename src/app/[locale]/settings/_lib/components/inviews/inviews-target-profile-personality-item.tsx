'use client';

import {Stack, Text, Title, Slider, Card, Grid, GridCol} from '@mantine/core';
import {ITargetProfilePersonality} from '@settings/_lib/models/inviews.interface';
import useInviewsPersonality from '@settings/_lib/hooks/inviews/use-inviews-personality';
import {memo, ReactNode} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getInviewTargetProfilePersonalityWeightSchema} from '@settings/_lib/utils/inviews-schema';
import {useTranslations} from 'next-intl';

const InviewsTargetProfilePersonalityItem = ({
	personality,
	withWeight = false,
	initialValue = 50,
	onValueChange
}: {
	personality: ITargetProfilePersonality;
	withWeight?: boolean;
	initialValue?: number;
	onValueChange?: (key: string, value: number) => void;
}): ReactNode => {
	const t = useTranslations('inviews');
	const {value, level, handleValueChange} = useInviewsPersonality({
		personality,
		initialValue,
		onValueChange
	});
	const {name, key, levels} = personality || {};

	return (
		<Card withBorder shadow="sm">
			<Stack gap="sm">
				<Title order={6}>{name}</Title>
				<Text size="sm" mih={140}>
					{levels?.[level]}
				</Text>
				<Grid align="center">
					<GridCol span={{xs: withWeight ? 8 : 12}}>
						<Slider
							value={value}
							mt="xl"
							min={0}
							max={100}
							size={15}
							thumbSize={30}
							labelAlwaysOn
							label={(value) => `${value}%`}
							onChange={handleValueChange}
						/>
					</GridCol>
					{withWeight && (
						<GridCol span={{xs: 4}}>
							<KbInputsRenderer
								inputSchema={getInviewTargetProfilePersonalityWeightSchema(
									{
										t,
										personalityName: key?.toLowerCase()
									}
								)}
							/>
						</GridCol>
					)}
				</Grid>
			</Stack>
		</Card>
	);
};

export default memo(InviewsTargetProfilePersonalityItem);
