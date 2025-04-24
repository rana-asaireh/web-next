import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbRadio from '../jb-radio';
import {IJbRadio} from '../models/jb-radio.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {RadioType} from '../models/jb-radio.type';

describe('JbRadio Component', () => {
	const defaultProps: IJbRadio = {
		label: 'Select a Fruit',
		name: 'radio_test',
		description: 'Please select your favorite fruit',
		options: [
			{id: '1', label: 'Apple', value: 'apple'},
			{id: '2', label: 'Banana', value: 'banana'},
			{id: '3', label: 'Cherry', value: 'cherry'}
		],
		spacing: 'sm',
		type: 'radio' as RadioType
	};

	test('renders the radio group with label and description', () => {
		renderWithMantineProvider(<JbRadio schema={defaultProps} value="" />);

		expect(screen.getByText(/Select a Fruit/i)).toBeInTheDocument();
		expect(
			screen.getByText(/Please select your favorite fruit/i)
		).toBeInTheDocument();
	});

	test('renders the correct number of radio buttons', () => {
		renderWithMantineProvider(<JbRadio schema={defaultProps} value="" />);

		const radioButtons = screen.getAllByRole('radio');
		expect(radioButtons).toHaveLength(3);
	});

	test('calls onChange with correct value when a radio button is selected', () => {
		const handleChange = jest.fn();
		const {rerender} = renderWithMantineProvider(
			<JbRadio schema={defaultProps} value="" onChange={handleChange} />
		);

		const appleRadio = screen.getByText('Apple');

		// Simulate selecting the radio button
		fireEvent.click(appleRadio);
		rerender(
			<JbRadio
				schema={defaultProps}
				value="apple"
				onChange={handleChange}
			/>
		);
		expect(handleChange).toHaveBeenCalledWith({value: 'apple'});
	});

	test('displays error message when provided', () => {
		const errorProps = {...defaultProps, error: 'This field is required'};
		renderWithMantineProvider(
			<JbRadio
				schema={errorProps}
				value=""
				onChange={() => alert(defaultProps.name)}
			/>
		);

		expect(screen.getByText(/This field is required/i)).toBeInTheDocument();
	});
});
