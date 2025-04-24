import {Card, CardSection} from '@mantine/core';

const DashboardPrimarySectionCardWrapper: React.FC<{
	children: React.ReactNode;
	headerChildren?: React.ReactNode;
}> = ({children, headerChildren}) => {
	return (
		<Card p="md" bg="#fff" radius="sm" withBorder={true} h="100%">
			{headerChildren && (
				<CardSection withBorder inheritPadding py="md">
					{headerChildren}
				</CardSection>
			)}
			{children}
		</Card>
	);
};

export default DashboardPrimarySectionCardWrapper;
