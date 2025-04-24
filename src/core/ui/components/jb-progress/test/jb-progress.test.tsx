import React from 'react';
import {screen} from '@testing-library/react';
import JbProgress from '@/core/ui/components/jb-progress/jb-progress';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {Level} from '@core/ui/components/jb-progress/models/jb-progress.type';

const mockProgressLevel: Level = 'intermediate';
const mockProgressSubtitle = 'Progress Subtitle';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn().mockReturnValue((key: string) => key)
}));

test('renders JbProgress with level and label for Progress', () => {
	renderWithMantineProvider(
		<JbProgress level={mockProgressLevel} label={mockProgressSubtitle} />
	);

	expect(screen.getByText(mockProgressSubtitle)).toBeInTheDocument();
	expect(screen.getByText('intermediate')).toBeInTheDocument();

	const progressBars = screen.getAllByRole('progressbar');
	expect(progressBars).toHaveLength(3);

	expect(progressBars[0]).toHaveAttribute('aria-label', 'progressLevel 1');
	expect(progressBars[1]).toHaveAttribute('aria-label', 'progressLevel 2');
	expect(progressBars[2]).toHaveAttribute('aria-label', 'progressLevel 3');
});
