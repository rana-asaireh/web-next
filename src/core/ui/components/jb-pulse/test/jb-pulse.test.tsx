import React from 'react';
import {screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import JbPulse from '@core/ui/components/jb-pulse/jb-pulse';
import {renderWithMantineProvider} from '@core/utils/testing/render';

// Mock Mantine and Tabler Icons
jest.mock('@mantine/core', () => {
	const originalModule = jest.requireActual('@mantine/core');
	return {
		__esModule: true,
		...originalModule,
		Box: ({children, ...props}: any) => (
			<div data-testid="box" {...props}>
				{children}
			</div>
		),
		ThemeIcon: ({children, ...props}: any) => (
			<div data-testid="theme-icon" {...props}>
				{children}
			</div>
		)
	};
});

jest.mock('@tabler/icons-react', () => ({
	IconExclamationCircle: () => <div data-testid="icon-exclamation-circle" />
}));

describe('JbPulse', () => {
	test('renders Box with ThemeIcon and IconExclamationCircle', () => {
		renderWithMantineProvider(<JbPulse />);

		const boxElement = screen.getByTestId('box');
		const themeIconElement = screen.getByTestId('theme-icon');
		const iconExclamationCircleElement = screen.getByTestId(
			'icon-exclamation-circle'
		);

		expect(boxElement).toBeInTheDocument();
		expect(themeIconElement).toBeInTheDocument();
		expect(iconExclamationCircleElement).toBeInTheDocument();
	});
});
