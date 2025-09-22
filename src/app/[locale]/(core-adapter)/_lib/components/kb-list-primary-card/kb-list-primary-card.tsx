import {KbListPrimaryCard} from '@bloovo/web-core/ui';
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
interface KbPrimaryCardProps {
	children: ReactNode;
}

export const KbPrimaryCard: React.FC<KbPrimaryCardProps> = ({children}) => {
	return (
		<KbListPrimaryCard schema={{p: 'md', shadow: 'sm', withBorder: false}}>
			{children}
		</KbListPrimaryCard>
	);
};
