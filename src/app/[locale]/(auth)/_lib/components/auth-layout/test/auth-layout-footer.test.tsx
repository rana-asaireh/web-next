import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import AuthFooter from '../auth-layout-footer';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'auth.terms_and_conditions': 'Terms and Conditions',
			'auth.privacy': 'Privacy Policy'
		};
		return translations[key] || key;
	}
}));

jest.mock('@mantine/core', () => {
	const originalModule = jest.requireActual('@mantine/core');
	return {
		__esModule: true,
		...originalModule,
		useMantineTheme: () => ({
			colors: {
				misc: ['#000', '#111', '#222', '#333', '#444', '#555', '#666']
			}
		})
	};
});

describe('AuthFooter Component', () => {
	test('renders the copyright and links correctly', () => {
		renderWithMantineProvider(<AuthFooter />);

		const copyRightElement = screen.getByText('copy_right');
		const termsLink = screen.getByText('terms_and_conditions');
		const privacyLink = screen.getByText('privacy');

		expect(copyRightElement).toBeInTheDocument();
		expect(termsLink).toBeInTheDocument();
		expect(privacyLink).toBeInTheDocument();
	});
});
