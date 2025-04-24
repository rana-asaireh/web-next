import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JbNoResultWrapper from '../jb-no-result-wrapper';

jest.mock('@core/ui/theme/constants', () => ({
	LAYOUT_COLORS: {
		SUB_HEADING: 'gray'
	}
}));

jest.mock('next-intl', () => ({
	useTranslations: jest.fn().mockReturnValue((key: string) => key)
}));

describe('JbNoResultWrapper Component', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	test('renders the no result icon and text', () => {
		renderWithMantineProvider(<JbNoResultWrapper />);

		// Check that the text is rendered correctly
		expect(screen.getByText('no_result_found')).toBeInTheDocument();
	});
});
