import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {IJbTextInput} from '../models/jb-text-input.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import JbText from '../jb-text';

describe('JbTextInput Component', () => {
	const defaultProps: IJbTextInput = {
		name: 'text',
		size: 'md',
		label: 'Name',
		placeholder: 'Enter your name',
		description: 'Please enter your full name',
		radius: 'sm',
		leftSection: <span>Left</span>,
		rightSection: <span>Right</span>,
		disabled: false,
		error: ''
	};

	test('renders the text input with correct props', () => {
		renderWithMantineProvider(<JbText schema={defaultProps} value="" />);

		expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
		expect(
			screen.getByPlaceholderText(/Enter your name/i)
		).toBeInTheDocument();
		expect(
			screen.getByText(/Please enter your full name/i)
		).toBeInTheDocument();
	});

	test('calls onChange with the correct value when input value changes', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbText schema={defaultProps} value="" onChange={handleChange} />
		);

		const input = screen.getByPlaceholderText(/Enter your name/i);
		fireEvent.change(input, {target: {value: 'John Doe'}});

		expect(handleChange).toHaveBeenCalledWith({value: 'John Doe'});
	});

	test('disables the input when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};
		renderWithMantineProvider(<JbText schema={disabledProps} value="" />);

		const input = screen.getByPlaceholderText(/Enter your name/i);
		expect(input).toBeDisabled();
	});

	test('display asterisk', () => {
		const errorProps: IJbTextInput = {
			...defaultProps,
			validations: [{rule: 'required'}]
		};
		renderWithMantineProvider(<JbText schema={errorProps} value={''} />);

		expect(screen.getByText('*'));
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};
		renderWithMantineProvider(<JbText schema={errorProps} value="" />);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});

	test('renders left and right sections correctly', () => {
		renderWithMantineProvider(<JbText schema={defaultProps} value="" />);

		expect(screen.getByText(/Left/i)).toBeInTheDocument();
		expect(screen.getByText(/Right/i)).toBeInTheDocument();
	});
});
