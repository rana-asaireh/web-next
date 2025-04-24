import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbTimePicker from '../jb-time-picker';
import {IJbTimePickerInput} from '../models/jb-time-picker.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbTimePicker Component', () => {
	const defaultProps: IJbTimePickerInput = {
		name: 'time',
		label: 'Select Time',
		description: 'Please select a time',
		size: 'md',
		radius: 'sm',
		withSeconds: true
	};

	test('renders the time picker input with correct props', () => {
		renderWithMantineProvider(
			<JbTimePicker schema={defaultProps} value="" />
		);

		expect(screen.getByLabelText(/Select Time/i)).toBeInTheDocument();

		expect(screen.getByText(/Please select a time/i)).toBeInTheDocument();
	});

	test('calls onChange with the correct value when input value changes', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbTimePicker
				schema={defaultProps}
				value=""
				onChange={handleChange}
			/>
		);

		const timeInput = screen.getByLabelText(/Select Time/i);
		fireEvent.change(timeInput, {target: {value: '12:30:00'}});

		expect(handleChange).toHaveBeenCalledWith({value: '12:30:00'});
	});

	test('display asterisk', () => {
		const errorProps: IJbTimePickerInput = {
			...defaultProps,
			validations: [{rule: 'required'}]
		};
		renderWithMantineProvider(
			<JbTimePicker schema={errorProps} value={[]} />
		);

		expect(screen.getByText('*'));
	});

	test('disables the time picker input when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};

		renderWithMantineProvider(
			<JbTimePicker schema={disabledProps} value="" />
		);

		const timeInput = screen.getByLabelText(/Select Time/i);

		expect(timeInput).toBeDisabled();
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};

		renderWithMantineProvider(
			<JbTimePicker schema={errorProps} value="" />
		);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});

	test('renders with seconds when withSeconds prop is true', () => {
		renderWithMantineProvider(
			<JbTimePicker schema={defaultProps} value="12:30:00" />
		);

		const timeInput = screen.getByLabelText(/Select Time/i);

		expect(timeInput).toHaveValue('12:30:00');
	});
});
