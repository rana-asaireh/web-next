import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import CandidateOtherInformation from '../candidate-other-information';
import {useTranslations} from 'next-intl';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@core/ui/components/jb-date-preview/jb-date-preview', () => ({
	__esModule: true,
	default: jest.fn(() => <div data-testid="jb-date-preview" />)
}));

jest.mock('@core/ui/components/jb-tag-label/jb-tag-label', () => ({
	__esModule: true,
	default: jest.fn(() => <div data-testid="jb-tag-label" />)
}));

describe('CandidateOtherInformation', () => {
	const mockUseTranslations = useTranslations as jest.Mock;

	beforeEach(() => {
		mockUseTranslations.mockReturnValue((key: string) => key);
	});

	it('renders two JbDatePreview components and one JbTagLabel component', () => {
		renderWithMantineProvider(<CandidateOtherInformation />);

		const datePreviewElements = screen.getAllByTestId('jb-date-preview');
		const tagLabelElement = screen.getByTestId('jb-tag-label');

		expect(datePreviewElements).toHaveLength(2);
		expect(tagLabelElement).toBeInTheDocument();
	});

	it('calls useTranslations with "jobs" as the argument', () => {
		renderWithMantineProvider(<CandidateOtherInformation />);

		expect(mockUseTranslations).toHaveBeenCalledWith('jobs');
	});
});
