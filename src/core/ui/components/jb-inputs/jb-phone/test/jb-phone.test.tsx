import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import 'react-international-phone/style.css';
import JbPhone from '../jb-phone';
import {IJbPhoneInput} from '../models/jb-phone-input.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbTextAreaInput Component', () => {
	const defaultProps: IJbPhoneInput = {
		name: 'text_area',
		size: 'md',
		label: 'phone',
		radius: 'sm',
		disabled: false,
		error: ''
	};

	test('renders the PhoneInput component', () => {
		renderWithMantineProvider(
			<JbPhone schema={defaultProps} value=""></JbPhone>
		);
		const inputElement = screen.getByText((_, element) => {
			return (
				element?.tagName.toLowerCase() === 'input' &&
				element?.className.includes('react-international-phone-input')
			);
		}) as HTMLDivElement;
		expect(inputElement).toBeInTheDocument();
	});

	test('displays the correct country flag when country code is entered', () => {
		renderWithMantineProvider(<JbPhone schema={defaultProps} value="" />);
		const flagElement = screen.getByText((_, element) => {
			return (
				element?.tagName.toLowerCase() === 'button' &&
				element?.className.includes(
					'react-international-phone-country-selector-button'
				)
			);
		}) as HTMLDivElement;
		expect(flagElement.title).toBe('United States');
	});

	test('calls the onChange function when the input value changes', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbPhone schema={defaultProps} value="" onChange={handleChange} />
		);

		const inputElement = screen.getByText((_, element) => {
			return (
				element?.tagName.toLowerCase() === 'input' &&
				element?.className.includes('react-international-phone-input')
			);
		}) as HTMLDivElement;
		fireEvent.change(inputElement, {target: {value: '+1234567890'}});

		expect(handleChange).toHaveBeenCalled();
	});
});
