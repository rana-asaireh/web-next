import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import CandidateOtherInformation from '../candidate-other-information';
import {useTranslations} from 'next-intl';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: jest.fn(() => <div data-testid="kb-date-preview" />)
}));

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: jest.fn(() => <div data-testid="kb-tag-label" />)
}));

describe('CandidateOtherInformation', () => {
	const mockUseTranslations = useTranslations as jest.Mock;

	beforeEach(() => {
		mockUseTranslations.mockReturnValue((key: string) => key);
	});

	it('renders two KbDatePreview components and one KbTagLabel component', () => {
		renderWithMantineProvider(<CandidateOtherInformation />);

		const datePreviewElements = screen.getAllByTestId('kb-date-preview');
		const tagLabelElement = screen.getByTestId('kb-tag-label');

		expect(datePreviewElements).toHaveLength(2);
		expect(tagLabelElement).toBeInTheDocument();
	});

	it('calls useTranslations with "jobs" as the argument', () => {
		renderWithMantineProvider(<CandidateOtherInformation />);

		expect(mockUseTranslations).toHaveBeenCalledWith('jobs');
	});
});
