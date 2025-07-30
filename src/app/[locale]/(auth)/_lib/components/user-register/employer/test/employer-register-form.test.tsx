import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import EmployerRegisterForm from '../employer-register-form';
import {useTranslations} from 'next-intl';
import {getCompleteRegistrationSteps} from '../../../../utils/employer-complete-registration';
import {InputSchema} from '@bloovo/web-core/ui';

jest.mock('next/navigation', () => ({
	useRouter: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@auth/_lib/utils/employer-register-schema', () => ({
	getCompleteRegistrationSteps: jest.fn()
}));

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: ({schema}: {schema: {label: string}}) => (
		<button>{schema.label}</button>
	)
}));

jest.mock('@auth/_lib/components/register/register-inputs', () => ({
	__esModule: true,
	default: ({
		employerRegisterInputsSchema
	}: {
		employerRegisterInputsSchema: InputSchema[];
	}) => (
		<div>
			{employerRegisterInputsSchema.map((input) => (
				<input key={input.name} placeholder={input.label} />
			))}
		</div>
	)
}));

describe('EmployerRegisterForm Component', () => {
	const mockTranslations = {
		'auth.sign_in': 'Sign In'
	};

	const mockEmployerRegisterSchema = [
		{name: 'email', label: 'Email'},
		{name: 'password', label: 'Password'}
	];

	type TranslationKeys = keyof typeof mockTranslations;

	beforeEach(() => {
		(useTranslations as jest.Mock).mockReturnValue(
			(key: TranslationKeys) => mockTranslations[key]
		);
		(getCompleteRegistrationSteps as jest.Mock).mockReturnValue(
			mockEmployerRegisterSchema
		);
	});

	test('renders the form correctly', () => {
		renderWithMantineProvider(<EmployerRegisterForm />);

		const emailInput = screen.getByPlaceholderText('Email');
		const passwordInput = screen.getByPlaceholderText('Password');

		expect(emailInput).toBeInTheDocument();
		expect(passwordInput).toBeInTheDocument();
	});
});
