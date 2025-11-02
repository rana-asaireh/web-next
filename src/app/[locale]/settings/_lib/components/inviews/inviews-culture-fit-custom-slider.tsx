'use client';

import {ReactNode} from 'react';
import classes from './styles/culture-fit-custom-slider.module.css';

const InviewsCultureFitCustomSlider = ({value}: {value: number}): ReactNode => {
	// Clamp value to ensure it's always within 0–100
	const sliderValue = Math.max(0, Math.min(value, 100));

	return (
		<div className={classes.wrapper}>
			<span className={classes.min}>0%</span>

			<div className={classes.container}>
				{/* White cut line (indicator) */}
				<div
					className={classes.cut}
					style={{left: `${sliderValue}%`}}
				/>

				{/* Arrow marker + percentage label */}
				<div
					className={classes.marker}
					style={{left: `${sliderValue}%`}}
				>
					<svg
						className={classes.arrow}
						width="30"
						height="30"
						viewBox="0 0 9 8"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M3.63393 0.500001C4.01883 -0.166666 4.98108 -0.166667 5.36598 0.5L8.39707 5.75C8.78197 6.41667 8.30085 7.25 7.53105 7.25H1.46887C0.699067 7.25 0.217942 6.41667 0.602842 5.75L3.63393 0.500001Z"
							fill="#FDBA2C"
						/>
					</svg>
					<span className={classes.label}>
						{Math.round(sliderValue)}%
					</span>
				</div>
			</div>

			<span className={classes.max}>100%</span>
		</div>
	);
};

export default InviewsCultureFitCustomSlider;
