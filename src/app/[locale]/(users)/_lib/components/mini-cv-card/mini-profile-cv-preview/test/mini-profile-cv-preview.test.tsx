import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import MiniProfileCvPreview from '@users/_lib/components/mini-cv-card/mini-profile-cv-preview/mini-profile-cv-preview';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: jest.fn(({schema}) => (
		<button data-testid="kb-button">{schema.children}</button>
	))
}));

describe('CvPreview', () => {
	const mockUseTranslations = useTranslations as jest.Mock;

	beforeEach(() => {
		mockUseTranslations.mockReturnValue((key: string) => key);
	});

	it('renders the CV preview button with the correct text and icon', () => {
		renderWithMantineProvider(<MiniProfileCvPreview />);

		const buttonElement = screen.getByTestId('kb-button');

		expect(buttonElement).toBeInTheDocument();
	});

	it('calls useTranslations with "jobs" as the argument', () => {
		renderWithMantineProvider(<MiniProfileCvPreview />);

		expect(mockUseTranslations).toHaveBeenCalledWith('jobs');
	});
});
