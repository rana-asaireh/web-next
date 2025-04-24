import {MantineSize} from '@mantine/core';

export interface IJbStepper {
	steps: IStep[];
	active: number;
	size?: MantineSize;
	onStepClick?: ($event: number) => void;
}

export interface IStep {
	label?: string;
	description?: string;
}
