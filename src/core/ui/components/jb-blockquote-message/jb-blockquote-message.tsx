import React from 'react';
import {Blockquote} from '@mantine/core';

/**
 * JbBlockquoteMessage is a component that wraps its children in a Mantine Blockquote component.
 *
 * @param {string} [color='danger.3' | 'warning.3'] - The color of the Blockquote. Default is 'danger.3'.
 * @param {React.ReactNode} children - The content to be displayed inside the Blockquote.
 *
 * @returns {React.ReactNode} The rendered Blockquote component with the specified color and content.
 *
 * @example
 * <JbBlockquoteMessage>
 *	 <Text c="danger.5">{error?.message}</Text>
 * </JbBlockquoteMessage>
 */
const JbBlockquoteMessage = ({
	color = 'danger.3',
	children
}: {
	color?: string;
	children: React.ReactNode;
}): React.ReactNode => {
	return (
		<Blockquote p="md" color={color}>
			{children}
		</Blockquote>
	);
};

export default JbBlockquoteMessage;
