import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import {useTranslations} from 'next-intl';
import MiniProfileContactInformation from '@users/_lib/components/mini-cv-card/mini-profile-contact-information/mini-profile-contact-information';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock(
	'@users/_lib/components/employer/employer-profile-cover/employer-profile-social-media',
	() => ({
		__esModule: true,
		default: jest.fn(() => (
			<div data-testid="employer-profile-social-media" />
		))
	})
);

describe('ContactInformation', () => {
	const mockUseTranslations = useTranslations as jest.Mock;

	beforeEach(() => {
		mockUseTranslations.mockReturnValue((key: string) => key);
	});

	it('renders the contact information correctly', () => {
		renderWithMantineProvider(<MiniProfileContactInformation />);

		const titleElement = screen.getByText('contact_information');
		const emailElement = screen.getByText('kjarrad@kabi.com');
		const phoneElement = screen.getByText('0568390789');
		const socialMediaComponent = screen.getByTestId(
			'employer-profile-social-media'
		);

		expect(titleElement).toBeInTheDocument();
		expect(emailElement).toBeInTheDocument();
		expect(phoneElement).toBeInTheDocument();
		expect(socialMediaComponent).toBeInTheDocument();
	});

	it('calls useTranslations with "jobs" as the argument', () => {
		renderWithMantineProvider(<MiniProfileContactInformation />);

		expect(mockUseTranslations).toHaveBeenCalledWith('jobs');
	});
});
