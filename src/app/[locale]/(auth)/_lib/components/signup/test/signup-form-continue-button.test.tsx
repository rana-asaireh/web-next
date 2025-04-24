import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import SignupFormContinueButton from '@auth/_lib/components/signup/signup-form-continue-button';
import {ROUTES} from '@auth/_lib/constants/constants';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('next/navigation', () => ({
	useRouter: jest.fn()
}));

jest.mock('@/core/ui/components/jb-button/jb-button', () => ({
	__esModule: true,
	default: ({
		schema,
		onClick
	}: {
		schema: {label: string};
		onClick: () => void;
	}) => <button onClick={onClick}>{schema.label}</button>
}));

describe('SignupFormContinueButton Component', () => {
	const mockTranslations = {
		continue: 'Continue'
	};

	type TranslationKeys = keyof typeof mockTranslations;

	beforeEach(() => {
		(useTranslations as jest.Mock).mockReturnValue(
			(key: TranslationKeys) => mockTranslations[key]
		);

		(useRouter as jest.Mock).mockReturnValue({
			push: jest.fn()
		});
	});

	test('renders the button correctly', () => {
		renderWithMantineProvider(<SignupFormContinueButton />);

		const continueButton = screen.getByText('Continue');
		expect(continueButton).toBeInTheDocument();
	});

	test('calls router.push with the correct route when button is clicked', () => {
		const mockPush = jest.fn();
		(useRouter as jest.Mock).mockReturnValue({
			push: mockPush
		});

		renderWithMantineProvider(<SignupFormContinueButton />);

		const continueButton = screen.getByText('Continue');
		fireEvent.click(continueButton);

		expect(mockPush).toHaveBeenCalledWith(ROUTES.EMPLOYER_REGISTER);
	});
});
