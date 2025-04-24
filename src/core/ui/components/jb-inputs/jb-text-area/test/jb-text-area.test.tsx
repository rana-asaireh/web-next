import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {IJbTextAreaInput} from '../models/jb-text-area.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import JbTextAreaInput from '../jb-text-area';

describe('JbTextAreaInput Component', () => {
	const defaultProps: IJbTextAreaInput = {
		name: 'text_area',
		size: 'md',
		label: 'Description',
		placeholder: 'Enter description...',
		description: 'Please enter a detailed description',
		radius: 'sm',
		minRows: 3,
		maxRows: 6,
		autosize: true,
		disabled: false,
		error: ''
	};

	test('renders the text area input with correct props', () => {
		renderWithMantineProvider(
			<JbTextAreaInput schema={defaultProps} value="" />
		);

		expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
		expect(
			screen.getByPlaceholderText(/Enter description.../i)
		).toBeInTheDocument();
		expect(
			screen.getByText(/Please enter a detailed description/i)
		).toBeInTheDocument();
	});

	test('calls onChange with the correct value when input value changes', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbTextAreaInput
				schema={defaultProps}
				value=""
				onChange={handleChange}
			/>
		);

		const textarea = screen.getByPlaceholderText(/Enter description.../i);
		fireEvent.change(textarea, {target: {value: 'New description'}});

		expect(handleChange).toHaveBeenCalledWith({value: 'New description'});
	});

	test('disables the text area input when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};
		renderWithMantineProvider(
			<JbTextAreaInput schema={disabledProps} value="" />
		);

		const textarea = screen.getByPlaceholderText(/Enter description.../i);
		expect(textarea).toBeDisabled();
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};
		renderWithMantineProvider(
			<JbTextAreaInput schema={errorProps} value="" />
		);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});

	test('applies the correct minRows and maxRows values', () => {
		renderWithMantineProvider(
			<JbTextAreaInput schema={defaultProps} value="" />
		);

		const textarea = screen.getByPlaceholderText(/Enter description.../i);
		fireEvent.change(textarea, {target: {value: 'A'.repeat(200)}});

		// This is a rough check to see if the textarea auto-expands correctly
		// based on the provided minRows and maxRows.
		expect(textarea).toHaveStyle({height: expect.stringContaining('px')});
	});

	test('respects autosize and resize props', () => {
		renderWithMantineProvider(
			<JbTextAreaInput schema={defaultProps} value="" />
		);

		const textarea = screen.getByPlaceholderText(/Enter description.../i);
		expect(textarea).toHaveStyle({resize: 'auto'});
	});

	test('renders left and right sections correctly', () => {
		const customProps = {
			...defaultProps,
			leftSection: <span>Left</span>,
			rightSection: <span>Right</span>
		};
		renderWithMantineProvider(
			<JbTextAreaInput schema={customProps} value="" />
		);

		expect(screen.getByText(/Left/i)).toBeInTheDocument();
		expect(screen.getByText(/Right/i)).toBeInTheDocument();
	});
});
