import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Divider, Flex, Title} from '@mantine/core';
import React, {ReactNode} from 'react';

const CardWrapperWithTitle = ({
	children,
	title,
	cardActions
}: {
	children: React.ReactNode;
	title: string;
	cardActions?: React.ReactNode;
}): ReactNode => {
	return (
		<KbListPrimaryCard schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}>
			<Flex p="md" align="center" justify="space-between">
				<Title c={LAYOUT_COLORS.BLACK} order={6}>
					{title}
				</Title>
				{cardActions}
			</Flex>
			<Divider />
			{children}
		</KbListPrimaryCard>
	);
};

export default CardWrapperWithTitle;
