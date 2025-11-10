import {Box, getGradient, useDirection, useMantineTheme} from '@mantine/core';
import React, {memo} from 'react';

/**
 * GradientBox is a reusable component that wraps its children in a box with a dynamic linear gradient background.
 * The gradient uses the system's primary color and adapts to RTL/LTR direction automatically.
 *
 * @param {React.ReactNode} props.children - The content to render inside the gradient box
 * @returns {JSX.Element} The rendered gradient box
 */
const GradientBox: React.FC<{children: React.ReactNode}> = ({children}) => {
	const theme = useMantineTheme();
	const {dir} = useDirection();
	const isRTL = dir === 'rtl';

	/**
	 * Gradient configuration using theme primary color and white.
	 * Direction is 270° for RTL, 90° for LTR.
	 */
	const gradientConfig = {
		from: 'primary.1',
		to: 'white',
		deg: isRTL ? 270 : 90
	};

	const gradient = getGradient(gradientConfig, theme);

	return (
		<Box bg={gradient} p="md" bdrs="lg">
			{children}
		</Box>
	);
};

export default memo(GradientBox);
