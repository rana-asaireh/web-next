import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import RegisterFormLegalNotice from '@auth/_lib/components/register/register-form-legal-notice';
import {useTranslations} from 'next-intl';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: ({children, href}: {children: React.ReactNode; href: string}) => (
		<a href={href}>{children}</a>
	)
}));

describe('EmployerRegisterFormNote Component', () => {
	const mockTranslations = {
		terms_text: 'By registering, you agree to the',
		terms_of_service: 'Terms of Service',
		privacy_policy: 'Privacy Policy',
		comma: ',',
		and: 'and',
		notification_settings: 'Notification Settings'
	};

	const mockRoutes = {
		TERMS_AND_CONDITIONS: '/terms',
		PRIVACY: '/privacy'
	};

	type TranslationKeys = keyof typeof mockTranslations;

	beforeEach(() => {
		(useTranslations as jest.Mock).mockReturnValue(
			(key: TranslationKeys) => mockTranslations[key]
		);
	});

	test('renders the note correctly', () => {
		renderWithMantineProvider(<RegisterFormLegalNotice />);

		const termsLink = screen.getByText('Terms of Service');
		const privacyLink = screen.getByText('Privacy Policy');
		const notificationLink = screen.getByText('Notification Settings.');

		expect(termsLink).toBeInTheDocument();
		expect(privacyLink).toBeInTheDocument();
		expect(notificationLink).toBeInTheDocument();

		expect(termsLink).toHaveAttribute(
			'href',
			mockRoutes.TERMS_AND_CONDITIONS
		);
		expect(privacyLink).toHaveAttribute('href', mockRoutes.PRIVACY);
		expect(notificationLink).toHaveAttribute('href', '#');
	});
});
