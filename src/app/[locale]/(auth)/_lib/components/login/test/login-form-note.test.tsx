import React from 'react';
import {screen} from '@testing-library/react';
import LoginFormNote from '../login-form-note';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'auth.dont_have_account': "Don't have an account?",
			'auth.sign_up': 'Sign Up'
		};
		return translations[key] || key;
	}
}));

describe('LoginFormNote Component', () => {
	test('renders the note and link correctly', () => {
		renderWithMantineProvider(<LoginFormNote />);

		const noteText = screen.getByText('dont_have_account');
		const signUpLink = screen.getByText('sign_up');

		expect(noteText).toBeInTheDocument();
		expect(signUpLink).toBeInTheDocument();
		expect(signUpLink).toHaveAttribute('href', '/signup-type');
	});
});
