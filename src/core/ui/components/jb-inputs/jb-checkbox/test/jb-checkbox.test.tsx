import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbCheckbox from '../jb-checkbox';
import {IJbCheckbox} from '../models/jb-checkbox.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbCheckbox Component', () => {
	const defaultProps: IJbCheckbox = {
		label: 'Select Fruits',
		name: 'checkbox_test',
		description: 'Please select your favorite fruits',
		options: [
			{id: '1', label: 'Apple', value: 'apple'},
			{id: '2', label: 'Banana', value: 'banana'},
			{id: '3', label: 'Cherry', value: 'cherry'}
		],
		spacing: 'sm',
		type: 'checkbox'
	};

	test('renders the checkbox group with label and description', () => {
		renderWithMantineProvider(
			<JbCheckbox schema={defaultProps} value={[]} />
		);

		expect(screen.getByText(/Select Fruits/i)).toBeInTheDocument();
		expect(
			screen.getByText(/Please select your favorite fruits/i)
		).toBeInTheDocument();
	});

	test('renders the correct number of checkboxes', () => {
		renderWithMantineProvider(
			<JbCheckbox schema={defaultProps} value={[]} />
		);

		const checkboxes = screen.getAllByRole('checkbox');
		expect(checkboxes).toHaveLength(3);
	});

	test('calls onChange with correct values when a checkbox is checked and unchecked', () => {
		const handleChange = jest.fn();
		const {rerender} = renderWithMantineProvider(
			<JbCheckbox
				schema={defaultProps}
				value={[]}
				onChange={handleChange}
			/>
		);

		const appleCheckbox = screen.getByTestId(`check-box-apple`);

		// Simulate checking the checkbox
		fireEvent.click(appleCheckbox);
		rerender(
			<JbCheckbox
				schema={defaultProps}
				value={['apple']}
				onChange={handleChange}
			/>
		);
		expect(handleChange).toHaveBeenCalledWith({value: ['apple']});

		// Simulate unchecking the checkbox
		fireEvent.click(appleCheckbox);
		rerender(
			<JbCheckbox
				schema={defaultProps}
				value={[]}
				onChange={handleChange}
			/>
		);
		expect(handleChange).toHaveBeenCalledWith({value: []});
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};
		renderWithMantineProvider(
			<JbCheckbox
				schema={errorProps}
				value={[]}
				onChange={() => alert(defaultProps.name)}
			/>
		);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});
});
