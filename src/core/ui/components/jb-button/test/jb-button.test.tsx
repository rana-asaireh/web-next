import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {IJbButton} from '../models/jb-button.interface';
import JbButton from '../jb-button';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbButton Component', () => {
	const defaultProps: IJbButton = {
		type: 'button',
		variant: 'filled',
		color: 'blue',
		radius: 'sm',
		disabled: false,
		leftSection: null,
		rightSection: null,
		label: 'Click Me'
	};

	test('renders the button with the correct label', () => {
		renderWithMantineProvider(<JbButton schema={defaultProps} />);

		const button = screen.getByRole('button', {name: /Click Me/i});
		expect(button).toBeInTheDocument();
	});

	test('calls the onClick handler when clicked', () => {
		const handleClick = jest.fn();
		renderWithMantineProvider(
			<JbButton schema={defaultProps} onClick={handleClick} />
		);

		const button = screen.getByRole('button', {name: /Click Me/i});
		fireEvent.click(button);

		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	test('disables the button when disabled prop is true', () => {
		renderWithMantineProvider(
			<JbButton schema={{...defaultProps, disabled: true}} />
		);

		const button = screen.getByRole('button', {name: /Click Me/i});
		expect(button).toBeDisabled();
	});

	test('renders custom left and right sections', () => {
		renderWithMantineProvider(
			<JbButton
				schema={{
					...defaultProps,
					leftSection: <span data-testid="left-section">Left</span>,
					rightSection: <span data-testid="right-section">Right</span>
				}}
			/>
		);

		const leftSection = screen.getByTestId('left-section');
		const rightSection = screen.getByTestId('right-section');

		expect(leftSection).toBeInTheDocument();
		expect(rightSection).toBeInTheDocument();
	});
});
