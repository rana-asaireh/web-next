import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import EmployerRegisterForm from '../employer-register-form';
import {useTranslations} from 'next-intl';
import {getEmployerRegisterInputsSchema} from '@app/[locale]/(auth)/_lib/utils/employer-register-schema';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

jest.mock('next/navigation', () => ({
	useRouter: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@app/[locale]/(auth)/_lib/utils/employer-register-schema', () => ({
	getEmployerRegisterInputsSchema: jest.fn()
}));

jest.mock('@/core/ui/components/jb-button/jb-button', () => ({
	__esModule: true,
	default: ({schema}: {schema: {label: string}}) => (
		<button>{schema.label}</button>
	)
}));

jest.mock(
	'@app/[locale]/(auth)/_lib/components/employer-register/employer-register-inputs',
	() => ({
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
	})
);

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
		(getEmployerRegisterInputsSchema as jest.Mock).mockReturnValue(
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
