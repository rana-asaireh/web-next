import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import JbLabelValuePreview from '@core/ui/components/jb-label-value-preview/jb-label-value-preview';

describe('JbLabelValuePreview', () => {
	it('renders the label correctly', () => {
		renderWithMantineProvider(<JbLabelValuePreview label="Test Label" />);

		const labelElement = screen.getByText('Test Label');
		expect(labelElement).toBeInTheDocument();
		expect(labelElement.tagName).toBe('H6');
	});

	it('renders the value correctly when provided', () => {
		renderWithMantineProvider(
			<JbLabelValuePreview label="Test Label" value="Test Value" />
		);

		const valueElement = screen.getByText('Test Value');
		expect(valueElement).toBeInTheDocument();
	});

	it('renders children correctly when provided', () => {
		renderWithMantineProvider(
			<JbLabelValuePreview label="Test Label">
				<span data-testid="child">Child Content</span>
			</JbLabelValuePreview>
		);

		const childElement = screen.getByTestId('child');
		expect(childElement).toBeInTheDocument();
		expect(childElement).toHaveTextContent('Child Content');
	});

	it('does not render the value when not provided', () => {
		renderWithMantineProvider(<JbLabelValuePreview label="Test Label" />);

		const valueElement = screen.queryByText('Test Value');
		expect(valueElement).not.toBeInTheDocument();
	});
});
