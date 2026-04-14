import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Flex, Title} from '@mantine/core';
import React, {ReactNode} from 'react';

const KbCardFormWrapperWithTitle = ({
	children,
	title,
	cardActions
}: {
	children: React.ReactNode;
	title: ReactNode;
	cardActions?: React.ReactNode;
}): ReactNode => {
	return (
		<KbListPrimaryCard
			headerChildren={
				<Flex w="100%" px="md" pt="md" align="center" justify="space-between">
					<Title c={LAYOUT_COLORS.BLACK} order={6}>
						{title}
					</Title>
					{cardActions}
				</Flex>
			}
			schema={{p: 0, shadow: 'none', withBorder: false, bdrs: 'lg'}}
		>
			{children}
		</KbListPrimaryCard>
	);
};

export default KbCardFormWrapperWithTitle;
