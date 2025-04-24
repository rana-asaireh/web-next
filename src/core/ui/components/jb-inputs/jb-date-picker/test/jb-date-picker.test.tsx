import React from 'react';
import {screen, fireEvent, waitFor} from '@testing-library/react';
import JbDatePicker from '../jb-date-picker';
import {IJbDatePickerInput} from '../models/jb-date-picker.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {DatePickerType} from '@mantine/dates';
import {InputSchema} from '@core/ui/components/models/input-base.type';

jest.mock('next-intl', () => ({
	useLocale: jest.fn()
}));

describe('JbDatePicker Component', () => {
	const defaultProps: IJbDatePickerInput = {
		name: 'date',
		type: 'default',
		label: 'Select Date',
		description: 'Please select a date',
		valueFormat: 'YYYY-MM-DD',
		minDate: new Date(2020, 0, 1),
		maxDate: new Date(2030, 11, 31),
		clearable: true,
		closeOnChange: true,
		dropDownType: 'popover'
	};

	test('renders the date picker with label and description', () => {
		renderWithMantineProvider(
			<JbDatePicker schema={defaultProps} value={null} />
		);

		expect(screen.getByText(/Select Date/i)).toBeInTheDocument();
		expect(screen.getByText(/Please select a date/i)).toBeInTheDocument();
	});

	test('calls onChange with the correct value when a date is selected', async () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbDatePicker
				schema={defaultProps}
				value={null}
				onChange={handleChange}
			/>
		);

		// Open date picker popover
		const input = screen.getByLabelText(/Select Date/i);
		fireEvent.click(input);

		// Wait for the date to be selectable
		const dateToSelect = await waitFor(() => screen.getByText('15'));
		fireEvent.click(dateToSelect);

		// Verify onChange is called with the selected date
		expect(handleChange).toHaveBeenCalledWith({value: expect.any(Date)});
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};
		renderWithMantineProvider(
			<JbDatePicker schema={errorProps} value={null} />
		);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});

	test('display asterisk', () => {
		const errorProps: InputSchema = {
			...defaultProps,
			validations: [{rule: 'required'}]
		};
		renderWithMantineProvider(
			<JbDatePicker schema={errorProps} value={null} />
		);

		expect(screen.getByText('*'));
	});

	test('handles date range selection', async () => {
		const rangeProps = {...defaultProps, type: 'range' as DatePickerType};
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbDatePicker
				schema={rangeProps}
				value={[null, null]}
				onChange={handleChange}
			/>
		);

		// Open date picker popover
		const input = screen.getByLabelText(/Select Date/i);
		fireEvent.click(input);

		// Wait for start and end dates to be selectable
		const startDate = await waitFor(() => screen.getByText('10'));
		fireEvent.click(startDate);

		const endDate = await waitFor(() => screen.getByText('20'));
		fireEvent.click(endDate);

		// Verify onChange is called with the selected date range
		expect(handleChange).toHaveBeenCalledWith({
			value: [expect.any(Date), expect.any(Date)]
		});
	});

	test('disables the date picker when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};
		renderWithMantineProvider(
			<JbDatePicker schema={disabledProps} value={null} />
		);

		const input = screen.getByLabelText(/Select Date/i);
		expect(input).toBeDisabled();
	});

	test('renders with the correct value format', async () => {
		const formattedProps = {...defaultProps, valueFormat: 'MM/DD/YYYY'};
		const {rerender} = renderWithMantineProvider(
			<JbDatePicker schema={formattedProps} value={null} />
		);

		// Open date picker popover
		const input = screen.getByLabelText(/Select Date/i);
		fireEvent.click(input);

		// Wait for the date to be selectable
		const dateToSelect = await waitFor(() => screen.getByText('15'));
		fireEvent.click(dateToSelect);

		// Rerender with selected date
		rerender(
			<JbDatePicker
				schema={formattedProps}
				value={new Date(2023, 5, 15)}
			/>
		);

		// Check the displayed value
		expect(input).toHaveTextContent('06/15/2023');
	});
});
