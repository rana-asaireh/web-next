import {MantineRadius, MantineShadow, MantineStyleProps} from '@mantine/core';

export interface IJbListPrimaryCard extends MantineStyleProps {
	shadow?: MantineShadow;
	withBorder?: boolean;
	radius?: MantineRadius;
}
