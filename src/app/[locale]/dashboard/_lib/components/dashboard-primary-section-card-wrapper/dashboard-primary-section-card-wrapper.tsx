import {Card, CardSection} from '@mantine/core';

const DashboardPrimarySectionCardWrapper: React.FC<{
	children: React.ReactNode;
	headerChildren?: React.ReactNode;
}> = ({children, headerChildren}) => {
	return (
		<Card p="md" bg="#fff" radius="lg" h="100%">
			{headerChildren && (
				<CardSection withBorder inheritPadding py="md" c="dark.9">
					{headerChildren}
				</CardSection>
			)}
			{children}
		</Card>
	);
};

export default DashboardPrimarySectionCardWrapper;
