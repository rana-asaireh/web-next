import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JbSelect from '@core/ui/components/jb-inputs/jb-select/jb-select';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {IJbSelect} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';

describe('JbSelect Component', () => {
	const mockSchema: IJbSelect = {
		name: 'test',
		options: [
			{id: '1', value: '1', label: 'Option 1'},
			{id: '2', value: '2', label: 'Option 2'},
			{id: '3', value: '3', label: 'Option 3'}
		],
		placeholder: 'Select an option',
		description: 'This is a description',
		clearable: true,
		searchable: true,
		multiselect: true,
		creatable: true,
		createPlaceholder: 'Create an option',
		label: 'Select Label',
		size: 'md',
		radius: 'sm',
		inputType: INPUT_TYPE.SELECT
	};

	const mockOnChange = jest.fn();

	test('renderWithMantineProviders the JbSelect component with provided schema', () => {
		renderWithMantineProvider(
			<JbSelect schema={mockSchema} value={[]} onChange={mockOnChange} />
		);

		// Check if the label is renderWithMantineProvidered
		expect(screen.getByLabelText('Select Label')).toBeInTheDocument();

		// Check if the placeholder is displayed
		expect(
			screen.getByPlaceholderText('Select an option')
		).toBeInTheDocument();

		// Check if the description is displayed
		expect(screen.getByText('This is a description')).toBeInTheDocument();
	});

	test('displays options when the dropdown is opened', () => {
		renderWithMantineProvider(
			<JbSelect schema={mockSchema} value={[]} onChange={mockOnChange} />
		);

		// Click the input to open the dropdown
		fireEvent.click(screen.getByPlaceholderText('Select an option'));

		// Check if the options are renderWithMantineProvidered
		expect(screen.getByText('Option 1')).toBeInTheDocument();
		expect(screen.getByText('Option 2')).toBeInTheDocument();
		expect(screen.getByText('Option 3')).toBeInTheDocument();
	});

	test('clears the selected option when clearable is enabled', () => {
		renderWithMantineProvider(
			<JbSelect
				schema={mockSchema}
				value={['1']}
				onChange={mockOnChange}
			/>
		);

		// Click the clear button
		fireEvent.click(screen.getByTestId('clear-button'));

		// Check if the onChange handler is called with an empty array
		expect(mockOnChange).toHaveBeenCalledWith({value: []});
	});
});
