import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import MainLayoutHeaderNotifications from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-notifications';

// Mock Mantine and Tabler Icons
jest.mock('@mantine/core', () => {
	const originalModule = jest.requireActual('@mantine/core');
	return {
		__esModule: true,
		...originalModule,
		ThemeIcon: ({children, ...props}: any) => (
			<div data-testid="theme-icon" {...props}>
				{children}
			</div>
		),
		Indicator: ({children, ...props}: any) => (
			<div data-testid="indicator" {...props}>
				{children}
			</div>
		)
	};
});

jest.mock('@tabler/icons-react', () => ({
	IconBell: () => <div data-testid="icon-bell" />
}));

describe('MainLayoutHeaderNotifications Component', () => {
	test('renders ThemeIcon with Indicator and IconBell', () => {
		renderWithMantineProvider(<MainLayoutHeaderNotifications />);

		const themeIconElement = screen.getByTestId('theme-icon');
		const iconBellElement = screen.getByTestId('icon-bell');

		expect(themeIconElement).toBeInTheDocument();
		expect(themeIconElement).toHaveClass('cursor-pointer');
		expect(themeIconElement).toHaveAttribute('bg', 'blue.0');
		expect(iconBellElement).toBeInTheDocument();
	});
});
