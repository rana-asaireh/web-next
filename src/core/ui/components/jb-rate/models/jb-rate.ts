import {MantineSize} from '@mantine/core';

export interface IJbRate {
	name: string;
	label?: string;
	emptyIcon?: React.ReactNode;
	fullIcon?: React.ReactNode;
	fractions?: number;
	readonly?: boolean;
	isRequiredError?: boolean;
	size?: MantineSize;
	isRequired?: boolean;
	isRatingRowDirection?: boolean;
	colorLabel?: string;
}
