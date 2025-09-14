import React from 'react';
import {Card, Container} from '@mantine/core';

const AuthFormsCard: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	const authCardStyleProps = {
		withBorder: true,
		shadow: 'md',
		p: 'xl',
		radius: 'sm',
		bg: '#fff'
	};

	return (
		<Container size="xs" p={{xs: 'xs', sm: 'xl'}}>
			<Card {...authCardStyleProps}>{children}</Card>
		</Container>
	);
};

export default AuthFormsCard;
