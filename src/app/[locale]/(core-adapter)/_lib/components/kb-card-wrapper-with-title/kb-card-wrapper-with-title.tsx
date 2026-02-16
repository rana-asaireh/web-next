import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Divider, Flex, Title} from '@mantine/core';
import React, {ReactNode} from 'react';

/**
 * A wrapper component that displays a card with a title and optional actions.
 *
 * @param props - The props for the CardWrapperWithTitle component.
 * @param props.children - The content to be rendered inside the card.
 * @param props.title - The title displayed at the top of the card.
 * @param props.cardActions - Optional React node to render action elements (e.g., buttons) next to the title.
 * @returns A card component with a title, optional actions, and children content.
 */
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
