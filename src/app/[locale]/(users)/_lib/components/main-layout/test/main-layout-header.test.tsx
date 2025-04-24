import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import MainLayoutHeader from '@users/_lib/components/main-layout/main-layout-header/main-layout-header';
import {ROUTES} from '@auth/_lib/constants/constants';

// Mock JbLink, JbLogo, and MainLayoutHeaderActionsBar components
jest.mock(
	'@core/ui/components/jb-link/jb-link',
	() =>
		({children, ...props}: any) => (
			<div data-testid="jb-link" {...props}>
				{children}
			</div>
		)
);
jest.mock('@core/ui/components/jb-logo/jb-logo', () => ({schema}: any) => (
	<div
		data-testid="jb-logo"
		style={{height: schema.height, width: schema.width}}
	></div>
));
jest.mock(
	'@users/_lib/components/main-layout/main-layout-header/main-layout-header-actions-bar',
	() => () => <div data-testid="main-layout-header-actions-bar"></div>
);

describe('MainLayoutHeader Component', () => {
	test('renders JbLink with JbLogo and MainLayoutHeaderActionsBar', () => {
		renderWithMantineProvider(<MainLayoutHeader />);

		const jbLinkElement = screen.getByTestId('jb-link');
		const jbLogoElement = screen.getByTestId('jb-logo');
		const actionsBarElement = screen.getByTestId(
			'main-layout-header-actions-bar'
		);

		// Check if JbLink contains the correct href
		expect(jbLinkElement).toHaveAttribute('href', ROUTES.LOGIN);

		// Check if JbLogo has the correct schema properties
		expect(jbLogoElement).toHaveStyle({height: '42px', width: '125px'});

		// Check if MainLayoutHeaderActionsBar is rendered
		expect(actionsBarElement).toBeInTheDocument();
	});
});
