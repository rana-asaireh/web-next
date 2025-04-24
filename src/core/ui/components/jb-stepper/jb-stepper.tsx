import {Stepper} from '@mantine/core';
import classes from './style/jb-stepper.module.css';
import {IJbStepper} from '@core/ui/components/jb-stepper/models/stepper.interface';
import {ReactNode} from 'react';

const JbStepper = ({
	steps,
	active,
	size = 'xs',
	onStepClick
}: IJbStepper): ReactNode => {
	return (
		<Stepper
			classNames={classes}
			size={size}
			active={active}
			onStepClick={onStepClick}
		>
			{steps.map((step, index) => {
				return (
					<Stepper.Step
						key={index}
						label={step.label}
						description={step.description}
					></Stepper.Step>
				);
			})}
		</Stepper>
	);
};
export default JbStepper;
