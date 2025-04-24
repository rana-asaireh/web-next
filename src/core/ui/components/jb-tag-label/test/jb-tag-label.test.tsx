import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import JbTagLabel from '../jb-tag-label';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

describe('JbTagLabel', () => {
	it('renders the label and icon correctly', () => {
		const IconMock = () => <svg data-testid="icon-mock" />;

		renderWithMantineProvider(
			<JbTagLabel label="Test Label" icon={<IconMock />} />
		);

		const labelElement = screen.getByText('Test Label');
		const iconElement = screen.getByTestId('icon-mock');

		expect(labelElement).toBeInTheDocument();
		expect(iconElement).toBeInTheDocument();
	});

	it('applies the correct background color from theme constants', () => {
		renderWithMantineProvider(
			<JbTagLabel label="Test Label" icon={<div />} />
		);

		const cardElement = screen
			.getByText('Test Label')
			.closest('.mantine-Card-root');
		expect(cardElement).toHaveStyle(
			`background-color: ${LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}`
		);
	});
});
