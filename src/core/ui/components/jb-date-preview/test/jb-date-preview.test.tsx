import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useLocale} from 'next-intl';
import JbDatePreview from '@core/ui/components/jb-date-preview/jb-date-preview';
import {formatDate} from '@/core/utils/time';

jest.mock('@/core/utils/time', () => ({
	formatDate: jest.fn()
}));

jest.mock('next-intl', () => ({
	useLocale: jest.fn()
}));

describe('JbDatePreview', () => {
	const mockFormatDate = formatDate as jest.Mock;
	const mockUseLocale = useLocale as jest.Mock;

	beforeEach(() => {
		mockUseLocale.mockReturnValue('en');
		mockFormatDate.mockReturnValue('Aug 11, 2024');
	});

	it('renders the label and formatted date correctly', () => {
		renderWithMantineProvider(
			<JbDatePreview label="Test Date" date={new Date('2024-08-11')} />
		);

		const labelElement = screen.getByText('Test Date');
		const dateElement = screen.getByText('Aug 11, 2024');

		expect(labelElement).toBeInTheDocument();
		expect(dateElement).toBeInTheDocument();
	});

	it('calls formatDate with the correct parameters', () => {
		renderWithMantineProvider(
			<JbDatePreview label="Test Date" date={new Date('2024-08-11')} />
		);

		expect(mockFormatDate).toHaveBeenCalledWith({
			dateString: '2024-08-11T00:00:00.000Z',
			locale: 'en',
			format: {
				day: 'numeric',
				month: 'short',
				year: 'numeric'
			}
		});
	});
});
