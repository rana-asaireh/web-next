import React, {ReactNode} from 'react';
import {Stack, Text} from '@mantine/core';
import classes from './style/jb-list-primary-mini-info-card.module.css';
import {IMiniInfoCard} from './models/jb-list-primary-mini-info-card.interface';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {ITranslateFunction} from '@core/models/translation.interface';

const JbMiniInfoCard: React.FC<{
	miniCard: IMiniInfoCard;
	t: ITranslateFunction;
}> = ({miniCard, t}): ReactNode => {
	return (
		<Stack
			gap="xs"
			h="100%"
			p="md"
			className={`${classes.miniInfoCard} ${miniCard?.clickable ? classes.miniInfoCardActive : ''}`}
		>
			<Text
				size="sm"
				fw="bold"
				c={`${miniCard.clickable ? 'var(--mantine-primary-color-filled)' : LAYOUT_COLORS.HEADING}`}
			>
				{miniCard.value !== undefined ? miniCard.value : t('not_found')}
			</Text>
			<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
				{miniCard.label}
			</Text>
		</Stack>
	);
};

export default JbMiniInfoCard;
