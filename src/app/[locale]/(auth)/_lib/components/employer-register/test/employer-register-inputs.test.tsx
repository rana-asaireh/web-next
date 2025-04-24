import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import EmployerRegisterInputs from '../employer-register-inputs';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

jest.mock('@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer', () => ({
	__esModule: true,
	default: ({inputSchema}: {inputSchema: InputSchema}) => (
		<input placeholder={inputSchema.label} />
	)
}));

jest.mock('../employer-register-form-note', () => ({
	__esModule: true,
	default: () => (
		<div data-testid="employer-register-form-note">Form Note</div>
	)
}));

describe('EmployerRegisterInputs Component', () => {
	const mockSchema: InputSchema[] = [
		{name: 'companyName', label: 'Company Name', inputType: 'text'},
		{name: 'companyEmail', label: 'Company Email', inputType: 'text'},
		{name: 'password', label: 'Password', inputType: 'password'},
		{
			name: 'confirmPassword',
			label: 'Confirm Password',
			inputType: 'password'
		}
	];

	test('renders all input fields and form note correctly', () => {
		renderWithMantineProvider(
			<EmployerRegisterInputs employerRegisterInputsSchema={mockSchema} />
		);

		const companyNameInput = screen.getByPlaceholderText('Company Name');
		const companyEmailInput = screen.getByPlaceholderText('Company Email');
		const passwordInput = screen.getByPlaceholderText('Password');
		const confirmPasswordInput =
			screen.getByPlaceholderText('Confirm Password');
		const formNote = screen.getByTestId('employer-register-form-note');

		expect(companyNameInput).toBeInTheDocument();
		expect(companyEmailInput).toBeInTheDocument();
		expect(passwordInput).toBeInTheDocument();
		expect(confirmPasswordInput).toBeInTheDocument();
		expect(formNote).toBeInTheDocument();
	});
});
