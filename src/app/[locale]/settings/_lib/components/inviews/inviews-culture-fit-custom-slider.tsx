import {ReactNode} from 'react';
import {Box, Flex, Text, useDirection} from '@mantine/core';
import classes from './styles/culture-fit-custom-slider.module.css';
import {DIRECTIONS} from '@core-adapter/_lib/constant/general';
import ArrowIcon from '@public/svg/custom-slider-arrow.svg';
import Image from 'next/image';

const InviewsCultureFitCustomSlider = ({value}: {value: number}): ReactNode => {
	const {dir} = useDirection();
	const isRtl = dir === DIRECTIONS.RTL;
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
					<Image
						src={ArrowIcon}
						alt="slider-arrow"
						className={classes.arrow}
					/>
					<Text>{Math.round(sliderValue)}%</Text>
				</Flex>
			</Box>

			<Text>100%</Text>
		</Flex>
	);
};

export default InviewsCultureFitCustomSlider;
