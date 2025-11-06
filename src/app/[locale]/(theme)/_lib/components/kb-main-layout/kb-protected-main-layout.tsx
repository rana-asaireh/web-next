'use client';

import React from 'react';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import KbMainLayoutContent from './kb-main-layout-content';
import KbProtectedBaseLayout from './kb-protected-base-layout';

/** * KbProtectedMainLayout is a layout component that wraps protected pages
 * with a common layout structure including header, footer, and side navigation.
 * @param {IKbMainLayoutProps} props - The properties for the layout component.
 * @param {React.ReactNode} props.children - The child components to be rendered within the layout.
 * @param {Array} [props.subItems] - Optional sub-items for navigation.
 * @return {JSX.Element} The rendered KbProtectedMainLayout component.
 */
const KbProtectedMainLayout: React.FC<IKbMainLayoutProps> = ({
	children,
	subItems
}) => {
	return (
		<KbProtectedBaseLayout subItems={subItems}>
			<KbMainLayoutContent subItems={subItems}>
				{children}
			</KbMainLayoutContent>
		</KbProtectedBaseLayout>
	);
};

export default KbProtectedMainLayout;
