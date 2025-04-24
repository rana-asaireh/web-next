import React from 'react';
import {Stack, Title} from '@mantine/core';

const JobseekerProfileCardWrapper: React.FC<{
	children: React.ReactNode;
	title: string;
	size?: string;
}> = ({children, title, size = 'md'}) => {
	return (
		<Stack>
			<Title order={6} fz={size} fw="bold">
				{title}
			</Title>
			{children}
		</Stack>
	);
};

export default JobseekerProfileCardWrapper;
