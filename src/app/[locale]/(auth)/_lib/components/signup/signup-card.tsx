import React from 'react';
import {useMantineTheme, Stack, Title, Card} from '@mantine/core';
import classes from './style/signup-card.module.css';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {IconProps} from '@tabler/icons-react';

const SignupCard: React.FC<{
	icon: React.ReactNode;
	title: string;
	isSelected: boolean;
	onClick: () => void;
}> = ({icon, title, isSelected, onClick}) => {
	const theme = useMantineTheme();

	return (
		<JbLink href="#">
			<Card
				className={`${classes.signupAccountTypeCard} ${isSelected ? classes.activeSignupAccountTypeCard : ''}`}
				onClick={onClick}
			>
				<Stack
					justify="center"
					align="center"
					gap="lg"
					className={classes.signupAccountTypeCardContent}
				>
					{React.cloneElement(icon as React.ReactElement<IconProps>, {
						color: theme.colors.info[6]
					})}
					<Title
						order={6}
						className={
							isSelected
								? classes.activeSignupAccountTypeCardTitle
								: classes.signupAccountTypeCardTitle
						}
					>
						{title}
					</Title>
				</Stack>
			</Card>
		</JbLink>
	);
};

export default SignupCard;
