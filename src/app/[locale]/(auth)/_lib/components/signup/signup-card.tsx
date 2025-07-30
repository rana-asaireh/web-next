import React from 'react';
import {useMantineTheme, Stack, Title, Card} from '@mantine/core';
import classes from './style/signup-card.module.css';
import {IconProps} from '@tabler/icons-react';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const SignupCard: React.FC<{
	icon: React.ReactNode;
	title: string;
	route: string;
}> = ({icon, title, route}) => {
	const theme = useMantineTheme();

	return (
		<KbLink href={route}>
			<Card className={`${classes.signupAccountTypeCard}`}>
				<Stack justify="center" align="center" gap="lg" h="100%">
					{React.cloneElement(icon as React.ReactElement<IconProps>, {
						color: theme.colors.info[6]
					})}
					<Title
						order={6}
						className={classes.signupAccountTypeCardTitle}
					>
						{title}
					</Title>
				</Stack>
			</Card>
		</KbLink>
	);
};

export default SignupCard;
