import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Box, Divider, Title} from '@mantine/core';
import React, {ReactNode} from 'react';

const CardWrapperWithTitle = ({children, title}: {children: React.ReactNode; title: string}): ReactNode => {
	return (
		<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
			<Box p={'md'}>
				<Title c="#000000" order={6}>
					{title}
				</Title>
			</Box>
			<Divider />
			{children}
		</KbListPrimaryCard>
	);
};

export default CardWrapperWithTitle;
