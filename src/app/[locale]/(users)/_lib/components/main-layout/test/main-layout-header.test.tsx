import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import MainLayoutHeader from '@users/_lib/components/main-layout/main-layout-header/main-layout-header';
import {ROUTES} from '@auth/_lib/constants/constants';

// Mock KbLink, KbLogo, and MainLayoutHeaderActionsBar components
jest.mock('@bloovo/web-core/ui', () => ({children, ...props}: any) => (
	<div data-testid="kb-link" {...props}>
		{children}
	</div>
));
jest.mock('@bloovo/web-core/ui', () => ({schema}: any) => (
	<div
		data-testid="kb-logo"
		style={{height: schema.height, width: schema.width}}
	></div>
));
jest.mock(
	'@users/_lib/components/main-layout/main-layout-header/main-layout-header-actions-bar',
	() => () => <div data-testid="main-layout-header-actions-bar"></div>
);

describe('MainLayoutHeader Component', () => {
	test('renders KbLink with KbLogo and MainLayoutHeaderActionsBar', () => {
		renderWithMantineProvider(<MainLayoutHeader />);

		const kbLinkElement = screen.getByTestId('kb-link');
		const kbLogoElement = screen.getByTestId('kb-logo');
		const actionsBarElement = screen.getByTestId(
			'main-layout-header-actions-bar'
		);

		// Check if KbLink contains the correct href
		expect(kbLinkElement).toHaveAttribute('href', ROUTES.LOGIN);

		// Check if KbLogo has the correct schema properties
		expect(kbLogoElement).toHaveStyle({height: '42px', width: '125px'});

		// Check if MainLayoutHeaderActionsBar is rendered
		expect(actionsBarElement).toBeInTheDocument();
	});
});
