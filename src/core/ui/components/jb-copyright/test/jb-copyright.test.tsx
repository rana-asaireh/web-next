import React from 'react';
import {screen} from '@testing-library/react';
import {useTranslations} from 'next-intl';
import {getFullYear} from '@/core/utils/time';
import JbCopyRight from '../jb-copyright';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

// Mocking the useTranslations hooks
jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

// Mocking the getFullYear function
jest.mock('@/core/utils/time', () => ({
	getFullYear: jest.fn()
}));

describe('JbCopyRight Component', () => {
	beforeEach(() => {
		// Mock the translations function to return a specific format
		(useTranslations as jest.Mock).mockReturnValue(
			(key: string, {value}: {value: number}) => {
				if (key === 'copy_right') {
					return `© ${value} Your Company`;
				}
			}
		);

		// Mock the getFullYear function to return a fixed year
		(getFullYear as jest.Mock).mockReturnValue(2024);
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	test('renders the copyright text with the current year', () => {
		renderWithMantineProvider(<JbCopyRight />);

		// Check if the text is rendered correctly
		expect(screen.getByText('© 2024 Your Company')).toBeInTheDocument();
	});
});
