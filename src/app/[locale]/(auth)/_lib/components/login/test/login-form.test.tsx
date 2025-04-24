import React from 'react';
import {screen} from '@testing-library/react';
import LoginForm from '../login-form';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('next/navigation', () => ({
	useRouter: jest.fn(),
	useSearchParams: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'auth.sign_in': 'Sign In',
			'auth.forget_password': 'Forgot Password?',
			'auth.email': 'Email',
			'auth.password': 'Password',
			'auth.enter_your_email': 'Enter your email',
			'auth.enter_your_password': 'Enter your password'
		};
		return translations[key] || key;
	}
}));

jest.mock('@auth/_lib/utils/login-inputs-schema', () => ({
	getLoginInputSchema: ({t}: {t: (_key: string) => string}) => [
		{
			inputType: 'text',
			label: t('auth.email'),
			name: 'email',
			placeholder: t('auth.enter_your_email'),
			radius: 'sm',
			size: 'md',
			validations: [
				{
					rule: 'required'
				},
				{rule: 'email'}
			]
		},
		{
			inputType: 'password',
			label: t('auth.password'),
			name: 'password',
			placeholder: t('auth.enter_your_password'),
			radius: 'sm',
			size: 'md',
			visibilityToggleButtonProps: {display: 'none'},
			passwordAcceptanceList: [],
			validations: [
				{
					rule: 'required'
				},
				{
					rule: 'min',
					value: 8
				},
				{
					rule: 'regex',
					value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/
				}
			]
		}
	]
}));

jest.mock(
	'@/core/utils/validations/schema-validations/form-schema.validation',
	() => ({
		createZodSchema: jest.fn().mockReturnValue({
			email: (value: string) =>
				value.includes('@') ? undefined : 'Invalid email',
			password: (value: string) =>
				value.length >= 6 ? undefined : 'Password too short'
		}),
		isRequiredField: jest.fn(({validations}) => {
			return !!validations?.some(
				(validation: {rule: string}) => validation.rule === 'required'
			);
		})
	})
);

describe('LoginForm Component', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	test('renders the form with all inputs and buttons', () => {
		renderWithMantineProvider(<LoginForm />);

		const emailInput = screen.getByPlaceholderText('Enter your email');
		const passwordInput = screen.getByPlaceholderText(
			'Enter your password'
		);
		const signInButton = screen.getByText('sign_in');
		const forgetPasswordLink = screen.getByText('forget_password');

		expect(emailInput).toBeInTheDocument();
		expect(passwordInput).toBeInTheDocument();
		expect(signInButton).toBeInTheDocument();
		expect(forgetPasswordLink).toBeInTheDocument();
	});
});
