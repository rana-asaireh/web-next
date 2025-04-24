import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useTranslations} from 'next-intl';
import SignupWrapper from '@auth/_lib/components/signup/signup-wrapper';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock(
	'@auth/_lib/components/auth-wrapper-background/auth-wrapper-background',
	() => ({
		__esModule: true,
		default: ({children}: {children: React.ReactNode}) => (
			<div data-testid="auth-wrapper-background">{children}</div>
		)
	})
);

jest.mock('../signup-form', () => ({
	__esModule: true,
	default: () => <div data-testid="signup-form">Signup Form</div>
}));

jest.mock('@/core/ui/components/jb-link/jb-link', () => ({
	__esModule: true,
	default: ({children, href}: {children: React.ReactNode; href: string}) => (
		<a href={href}>{children}</a>
	)
}));

describe('SignupWrapper Component', () => {
	const mockTranslations = {
		'auth.already_have_account': 'Already have an account?',
		'auth.sign_in': 'Sign In'
	};

	type TranslationKeys = keyof typeof mockTranslations;

	beforeEach(() => {
		(useTranslations as jest.Mock).mockReturnValue(
			(key: TranslationKeys) => mockTranslations[key]
		);
	});

	test('renders the wrapper correctly', () => {
		renderWithMantineProvider(<SignupWrapper />);

		const authWrapperBackground = screen.getByTestId(
			'auth-wrapper-background'
		);
		const registerForm = screen.getByTestId('signup-form');

		expect(authWrapperBackground).toBeInTheDocument();
		expect(registerForm).toBeInTheDocument();
	});
});
