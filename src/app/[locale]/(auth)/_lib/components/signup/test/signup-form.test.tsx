import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useTranslations} from 'next-intl';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import SignupForm from '@auth/_lib/components/signup/signup-form';

jest.mock('next/navigation', () => ({
	useRouter: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@auth/_lib/components/auth-card-header/auth-card-header', () => ({
	__esModule: true,
	default: ({
		title,
		subtitle
	}: {
		title: React.ReactNode;
		subtitle: React.ReactNode;
	}) => (
		<div>
			<div data-testid="auth-card-title">{title}</div>
			<div data-testid="auth-card-subtitle">{subtitle}</div>
		</div>
	)
}));

jest.mock('../signup-cards', () => ({
	__esModule: true,
	default: () => <div data-testid="signup-cards">Register Cards</div>
}));

jest.mock('@/core/ui/components/jb-button/jb-button', () => ({
	__esModule: true,
	default: ({schema}: {schema: IJbButton}) => <button>{schema.label}</button>
}));

describe('SignupForm Component', () => {
	const mockTranslations = {
		'auth.welcome_to_jobbit': 'Welcome to Jobbit',
		'auth.join_us': 'Join us',
		'auth.continue': 'Continue'
	};

	type TranslationKeys = keyof typeof mockTranslations;

	beforeEach(() => {
		(useTranslations as jest.Mock).mockReturnValue(
			(key: TranslationKeys) => mockTranslations[key]
		);
	});

	test('renders the form correctly', () => {
		renderWithMantineProvider(<SignupForm />);

		const titleElement = screen.getByTestId('auth-card-title');
		const subtitleElement = screen.getByTestId('auth-card-subtitle');
		const registerCardsElement = screen.getByTestId('signup-cards');

		expect(titleElement).toBeInTheDocument();
		expect(subtitleElement).toBeInTheDocument();
		expect(registerCardsElement).toBeInTheDocument();
	});
});
