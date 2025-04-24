import React from 'react';
import {render, screen} from '@testing-library/react';
import JbPrimaryFilterLabel from '../jb-primary-filter-label';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbPrimaryFilterLabel Component', () => {
	test('renders label correctly', () => {
		renderWithMantineProvider(<JbPrimaryFilterLabel label="Test Label" />);

		const labelElement = screen.getByText('Test Label');
		expect(labelElement).toBeInTheDocument();
		expect(labelElement).toHaveStyle(`color: ${LAYOUT_COLORS.SUB_HEADING}`);
	});

	test('renders subLabel correctly when provided', () => {
		renderWithMantineProvider(
			<JbPrimaryFilterLabel label="Test Label" subLabel="Test SubLabel" />
		);

		const subLabelElement = screen.getByText('Test SubLabel');
		expect(subLabelElement).toBeInTheDocument();
		expect(subLabelElement).toHaveStyle(
			'color: var(--mantine-primary-color-filled)'
		);
	});

	test('does not render subLabel when not provided', () => {
		renderWithMantineProvider(<JbPrimaryFilterLabel label="Test Label" />);

		const subLabelElement = screen.queryByText('Test SubLabel');
		expect(subLabelElement).not.toBeInTheDocument();
	});
});
