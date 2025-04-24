import React from 'react';
import {Text, Title, Stack} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import classes from './styles/employer-side-info-card.module.css';

const EmployerSideCardContentBody: React.FC<{
	title: string;
	profileInfo: {[key: string]: string | undefined};
}> = ({title, profileInfo}) => (
	<Stack gap="sm">
		<Title size="md">{title}</Title>
		{Object.values(profileInfo).map(
			(value, index) =>
				value && (
					<Text
						key={value + `${index}`}
						c={LAYOUT_COLORS.SUB_HEADING}
						className={`${classes.ltr} break-word`}
					>
						{value}
					</Text>
				)
		)}
	</Stack>
);

export default EmployerSideCardContentBody;
