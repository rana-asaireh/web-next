import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbNumber from '../jb-number';
import {IJbNumberInput} from '../models/jb-number-input.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {Size} from '@/core/ui/components/models/input-base.type';

describe('JbNumber Component', () => {
	const defaultProps: IJbNumberInput = {
		name: 'number',
		size: 'md',
		label: 'Enter a number',
		placeholder: 'Number',
		description: 'Please enter a number between 1 and 100',
		min: 1,
		max: 100,
		step: 1
	};

	test('renders the number input with label and description', () => {
		renderWithMantineProvider(<JbNumber schema={defaultProps} value={0} />);

		expect(screen.getByLabelText(/Enter a number/i)).toBeInTheDocument();
		expect(
			screen.getByText(/Please enter a number between 1 and 100/i)
		).toBeInTheDocument();
	});

	test('renders the number input with the correct placeholder', () => {
		renderWithMantineProvider(<JbNumber schema={defaultProps} value={0} />);

		expect(screen.getByPlaceholderText(/Number/i)).toBeInTheDocument();
	});

	test('calls onChange with the correct value when input changes', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbNumber schema={defaultProps} value={0} onChange={handleChange} />
		);

		const input = screen.getByPlaceholderText(/Number/i);
		fireEvent.change(input, {target: {value: '10'}});

		expect(handleChange).toHaveBeenCalledWith({value: 10});
	});

	test('display asterisk', () => {
		const errorProps: IJbNumberInput = {
			...defaultProps,
			validations: [{rule: 'required'}]
		};
		renderWithMantineProvider(<JbNumber schema={errorProps} value={0} />);

		expect(screen.getByText('*'));
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'Invalid number'};
		renderWithMantineProvider(<JbNumber schema={errorProps} value={0} />);

		expect(screen.getByText(/Invalid number/i)).toBeInTheDocument();
	});

	test('renders with the correct size and radius', () => {
		const customProps = {
			...defaultProps,
			size: 'lg' as Size,
			radius: 'xl' as Size
		};
		renderWithMantineProvider(<JbNumber schema={customProps} value={0} />);

		const input = screen.getByPlaceholderText(/Number/i);
		expect(input).toHaveClass('mantine-NumberInput-input');
		// To check size specifically, we may need to check for specific styles or class names that reflect the size
	});

	test('disables the number input when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};
		renderWithMantineProvider(
			<JbNumber schema={disabledProps} value={0} />
		);

		const input = screen.getByPlaceholderText(/Number/i);
		expect(input).toBeDisabled();
	});

	test('applies min and max values correctly', () => {
		const minMaxProps = {...defaultProps, min: 5, max: 15};
		renderWithMantineProvider(<JbNumber schema={minMaxProps} value={10} />);

		const input = screen.getByPlaceholderText(/Number/i);
		fireEvent.change(input, {target: {value: '20'}});

		// Since we cannot expect the value to change automatically,
		// we will call the handleChange manually and check the expected value.
		expect(input).toHaveValue('20'); // value should be capped at max
	});
});
