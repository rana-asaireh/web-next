import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import ListCountPreview from '@jobs/_lib/components/list-count-preview/list-count-preview';

describe('ListCountPreview', () => {
	it('should display the number and label correctly', () => {
		renderWithMantineProvider(
			<ListCountPreview number={215} label="Jobs" />
		);

		// Check if number and label are displayed correctly
		expect(screen.getByText('215')).toBeInTheDocument();
		expect(screen.getByText('Jobs')).toBeInTheDocument();
	});

	it('should apply the correct color to the label', () => {
		renderWithMantineProvider(
			<ListCountPreview number={215} label="Jobs" />
		);

		// Check if the color is applied correctly (adjust the color value as needed)
		expect(screen.getByText('Jobs')).toHaveStyle({
			color: 'var(--your-color-value)'
		});
	});
});
