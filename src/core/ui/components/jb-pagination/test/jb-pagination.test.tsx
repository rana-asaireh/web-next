import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JbPaginationNumbers from '@/core/ui/components/jb-pagination/jb-pagination-numbers';

// Mock constants
jest.mock('@core/ui/theme/constants', () => ({
	LAYOUT_COLORS: {
		SUB_HEADING: 'gray'
	}
}));

describe('JbPagination Component', () => {
	const mockOnChange = jest.fn();

	afterEach(() => {
		jest.clearAllMocks();
	});

	test('renders the correct number of pages', () => {
		renderWithMantineProvider(
			<JbPaginationNumbers value={1} total={5} onChange={mockOnChange} />
		);
		expect(screen.getAllByRole('button')).toHaveLength(5);
	});

	test('calls onChange with correct value when a page is clicked', () => {
		renderWithMantineProvider(
			<JbPaginationNumbers value={1} total={5} onChange={mockOnChange} />
		);
		const secondPage = screen.getByText('2');
		fireEvent.click(secondPage);
		expect(mockOnChange).toHaveBeenCalledWith({page: 2});
	});

	test('does not call onChange when disabled', () => {
		renderWithMantineProvider(
			<JbPaginationNumbers
				value={1}
				total={5}
				disabled={true}
				onChange={mockOnChange}
			/>
		);
		const secondPage = screen.getByText('2');
		fireEvent.click(secondPage);
		expect(mockOnChange).not.toHaveBeenCalled();
	});
});
