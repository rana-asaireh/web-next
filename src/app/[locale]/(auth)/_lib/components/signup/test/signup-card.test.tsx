import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useMantineTheme} from '@mantine/core';
import SignupCard from '@auth/_lib/components/signup/signup-card';

jest.mock('@mantine/core', () => ({
	...jest.requireActual('@mantine/core'),
	useMantineTheme: jest.fn()
}));

describe('SignupCard Component', () => {
	const mockTheme = {
		colors: {
			blue: [
				'#0000ff',
				'#0000ee',
				'#0000dd',
				'#0000cc',
				'#0000bb',
				'#0000aa',
				'#000099'
			] // add necessary colors
		}
	};

	const mockStyles = {
		width: '200px',
		padding: '20px',
		borderRadius: '10px',
		shadow: 'sm',
		opacity: 1,
		border: '1px solid #000',
		iconColor: '#000099',
		labelWeight: 700
	};

	beforeEach(() => {
		(useMantineTheme as jest.Mock).mockReturnValue(mockTheme);
	});

	test('renders correctly with required props', () => {
		const mockIcon = <svg data-testid="icon" />;
		renderWithMantineProvider(
			<SignupCard
				icon={mockIcon}
				title="Test Label"
				isSelected={false}
				onClick={jest.fn()}
			/>
		);

		const labelElement = screen.getByText('Test Label');
		const iconElement = screen.getByTestId('icon');

		expect(labelElement).toBeInTheDocument();
		expect(iconElement).toBeInTheDocument();
	});

	test('applies styles correctly based on isSelected prop', () => {
		const mockIcon = <svg data-testid="icon" />;
		renderWithMantineProvider(
			<SignupCard
				icon={mockIcon}
				title="Test Label"
				isSelected={true}
				onClick={jest.fn()}
			/>
		);

		const iconElement = screen.getByTestId('icon');
		expect(iconElement).toHaveAttribute('color', mockStyles.iconColor);
	});
});
