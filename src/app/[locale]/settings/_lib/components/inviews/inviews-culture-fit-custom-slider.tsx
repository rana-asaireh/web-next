import {ReactNode} from 'react';
import {Box, Flex, Text} from '@mantine/core';
import classes from './styles/culture-fit-custom-slider.module.css';
import {DIRECTIONS} from '@core-adapter/_lib/constant/general';

const InviewsCultureFitCustomSlider = ({value}: {value: number}): ReactNode => {
	const isRtl =
		typeof document !== 'undefined' && document.dir === DIRECTIONS.RTL;
	// Clamp value to ensure it's always within 0–100
	const sliderValue = Math.max(0, Math.min(value, 100));

	const positionStyle = isRtl
		? {right: `${sliderValue}%`, transform: 'translateX(50%)'}
		: {left: `${sliderValue}%`, transform: 'translateX(-50%)'};

	const gradient = isRtl
		? 'linear-gradient(90deg, #4fa98a 1.41%, #f38484 100%)'
		: 'linear-gradient(270deg, #4fa98a 1.41%, #f38484 100%)';

	return (
		<Flex
			w="100%"
			h={120}
			align="center"
			justify="center"
			gap={12}
			m="0 auto"
		>
			<Text>0%</Text>

			<Box
				h={30}
				pos="relative"
				w="100%"
				bg={gradient}
				bdrs={35}
				className={classes.container}
			>
				{/* White cut line (indicator) */}
				<Box
					className={classes.cut}
					pos="absolute"
					w={3}
					h={30}
					top={0}
					bottom={0}
					bg="#fff"
					style={positionStyle}
				/>

				{/* Arrow marker + percentage label */}
				<Flex
					className={classes.marker}
					pos="absolute"
					top={30}
					ta="center"
					style={positionStyle}
					direction="column"
					align="center"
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
					<Text>{Math.round(sliderValue)}%</Text>
				</Flex>
			</Box>

			<Text>100%</Text>
		</Flex>
	);
};

export default InviewsCultureFitCustomSlider;
