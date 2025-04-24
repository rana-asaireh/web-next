import React from 'react';
import {Card} from '@mantine/core';
import {IEmployerProfileCard} from '@users/_lib/models/employer-profile-card.interface';

const EmployerProfileCard = ({
	children
}: IEmployerProfileCard): React.ReactElement => {
	return (
		<Card
			mih={{base: 'auto', lg: '110vh'}}
			shadow="sm"
			padding="0"
			m="xs"
			radius="md"
			withBorder
		>
			{children}
		</Card>
	);
};

export default EmployerProfileCard;
