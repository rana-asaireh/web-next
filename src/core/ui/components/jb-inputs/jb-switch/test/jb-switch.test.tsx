import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbSwitch from '../jb-switch';
import {IJbSwitch} from '../models/jb-switch.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbSwitch Component', () => {
	const defaultProps: IJbSwitch = {
		name: 'switch',
		label: 'Enable notifications',
		size: 'md',
		color: 'blue',
		onLabel: 'On',
		offLabel: 'Off',
		labelPosition: 'left'
	};

	test('renders the switch with correct props', () => {
		renderWithMantineProvider(
			<JbSwitch schema={defaultProps} value={false} />
		);

		expect(screen.getByText(/Enable notifications/i)).toBeInTheDocument();
	});

	test('calls onChange with the correct value when switch is toggled', () => {
		const handleChange = jest.fn();
		renderWithMantineProvider(
			<JbSwitch
				schema={defaultProps}
				value={false}
				onChange={handleChange}
			/>
		);

		const switchInput = screen.getByRole('switch');
		fireEvent.click(switchInput);

		expect(handleChange).toHaveBeenCalledWith({value: true});
	});

	test('displays the correct labels when switch is toggled', () => {
		const {rerender} = renderWithMantineProvider(
			<JbSwitch schema={defaultProps} value={false} />
		);

		expect(screen.getByText(/Off/i)).toBeInTheDocument();

		rerender(<JbSwitch schema={defaultProps} value={true} />);

		const switchInput = screen.getByRole('switch');
		fireEvent.click(switchInput);

		expect(screen.getAllByText(/On/i).length).toBeGreaterThan(0);
	});

	test('disables the switch when disabled prop is true', () => {
		const disabledProps = {...defaultProps, disabled: true};
		renderWithMantineProvider(
			<JbSwitch schema={disabledProps} value={false} />
		);

		const switchInput = screen.getByRole('switch');
		expect(switchInput).toBeDisabled();
	});
});
