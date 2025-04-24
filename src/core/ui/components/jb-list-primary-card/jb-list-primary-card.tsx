import {Card, CardSection, Group} from '@mantine/core';
import {IJbListPrimaryCard} from './models/jb-list-primary-card.interface';

const JbListPrimaryCard: React.FC<{
	children: React.ReactNode;
	headerChildren?: React.ReactNode;
	schema?: IJbListPrimaryCard;
}> = ({children, headerChildren, schema}) => {
	const {
		withBorder = true,
		shadow = 'md',
		p = 'md',
		radius = 'sm',
		bg = '#fff',
		...rest
	} = schema || {};

	return (
		<Card
			p={p}
			bg={bg}
			shadow={shadow}
			radius={radius}
			withBorder={withBorder}
			{...rest}
		>
			{headerChildren && (
				<CardSection withBorder inheritPadding py="md">
					<Group justify="space-between">{headerChildren}</Group>
				</CardSection>
			)}
			{children}
		</Card>
	);
};

export default JbListPrimaryCard;
