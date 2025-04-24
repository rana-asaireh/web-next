import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import MainLayoutHeaderMessages from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-messages';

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
		)
	};
});

jest.mock('@tabler/icons-react', () => ({
	IconMessage: () => <div data-testid="icon-message" />
}));

describe('MainLayoutHeaderMessages Component', () => {
	test('renders ThemeIcon with IconMessage', () => {
		renderWithMantineProvider(<MainLayoutHeaderMessages />);

		const themeIconElement = screen.getByTestId('theme-icon');
		const iconMessageElement = screen.getByTestId('icon-message');

		expect(themeIconElement).toBeInTheDocument();
		expect(themeIconElement).toHaveClass('cursor-pointer');
		expect(themeIconElement).toHaveAttribute('bg', 'blue.0');
		expect(iconMessageElement).toBeInTheDocument();
	});
});
