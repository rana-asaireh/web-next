import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import LoginInputs from '../login-inputs';
import {
	InputSchema,
	InputType
} from '@/core/ui/components/models/input-base.type';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'auth.email': 'Email',
			'auth.password': 'Password',
			'auth.enter_your_email': 'Enter your email',
			'auth.enter_your_password': 'Enter your password'
		};
		return translations[key] || key;
	}
}));

jest.mock('@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer', () => ({
	__esModule: true,
	default: ({inputSchema}: {inputSchema: InputSchema}) => (
		<div data-testid={`input-${inputSchema.name}`}>{inputSchema.label}</div>
	)
}));

const mockSchema = [
	{
		inputType: 'text' as InputType,
		label: 'Email',
		name: 'email',
		placeholder: 'Enter your email'
	},
	{
		inputType: 'password' as InputType,
		label: 'Password',
		name: 'password',
		placeholder: 'Enter your password'
	}
];

describe('LoginInputs Component', () => {
	test('renders all input fields and children correctly', () => {
		renderWithMantineProvider(
			<LoginInputs loginInputsSchema={mockSchema}>
				<div data-testid="child">Child Content</div>
			</LoginInputs>
		);

		const emailInput = screen.getByTestId('input-email');
		const passwordInput = screen.getByTestId('input-password');
		const childContent = screen.getByTestId('child');

		expect(emailInput).toBeInTheDocument();
		expect(passwordInput).toBeInTheDocument();
		expect(childContent).toBeInTheDocument();
	});
});
