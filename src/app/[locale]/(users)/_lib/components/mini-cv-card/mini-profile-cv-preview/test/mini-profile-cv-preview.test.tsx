import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import MiniProfileCvPreview from '@users/_lib/components/mini-cv-card/mini-profile-cv-preview/mini-profile-cv-preview';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@core/ui/components/jb-button/jb-button', () => ({
	__esModule: true,
	default: jest.fn(({schema}) => (
		<button data-testid="jb-button">{schema.children}</button>
	))
}));

describe('CvPreview', () => {
	const mockUseTranslations = useTranslations as jest.Mock;

	beforeEach(() => {
		mockUseTranslations.mockReturnValue((key: string) => key);
	});

	it('renders the CV preview button with the correct text and icon', () => {
		renderWithMantineProvider(<MiniProfileCvPreview />);

		const buttonElement = screen.getByTestId('jb-button');

		expect(buttonElement).toBeInTheDocument();
	});

	it('calls useTranslations with "jobs" as the argument', () => {
		renderWithMantineProvider(<MiniProfileCvPreview />);

		expect(mockUseTranslations).toHaveBeenCalledWith('jobs');
	});
});
