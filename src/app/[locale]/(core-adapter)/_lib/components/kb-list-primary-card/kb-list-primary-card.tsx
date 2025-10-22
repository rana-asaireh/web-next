'use client';

import {KbListPrimaryCard as KbListPrimaryCardCore} from '@bloovo/web-core/ui';
import React, {ReactNode} from 'react';

/**
 * KbPrimaryCard is a wrapper component that renders its children inside
 * the standardized KbListPrimaryCard from @bloovo/web-core/ui.
 * It ensures consistent card layout and Mantine padding across the app.
 *
 * @param {Object} props - The component props.
 * @param {ReactNode} props.children - The content to render inside the card.
 *
 * @returns {JSX.Element} - Returns a KbListPrimaryCard with the provided children.
 */

export const KbListPrimaryCard = ({
	children
}: {
	children: ReactNode;
}): React.ReactElement => {
	return (
		<KbListPrimaryCardCore
			schema={{
				p: 'md',
				shadow: 'sm',
				withBorder: false,
				bdrs: 'lg',
				h: '100%'
			}}
		>
			{children}
		</KbListPrimaryCardCore>
	);
};
