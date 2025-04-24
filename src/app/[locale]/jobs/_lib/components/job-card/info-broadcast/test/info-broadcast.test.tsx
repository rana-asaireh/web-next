import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import BodyInfoBroadcast from '@jobs/_lib/components/job-card/info-broadcast/info-broadcast-body';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('BodyInfoBroadcast Component', () => {
	test('renders text and button correctly', () => {
		// Mock the onSubmitClick function
		const onSubmitClick = jest.fn();

		// Render the component
		renderWithMantineProvider(
			<BodyInfoBroadcast onSubmitClick={onSubmitClick} />
		);

		// Check if the text is rendered correctly
		expect(screen.getByText('successfully_broadcast')).toBeInTheDocument();
		expect(
			screen.getByText('your_job_with_number_candidates')
		).toBeInTheDocument();

		// Check if the button is rendered and clickable
		const button = screen.getByText('view_broadcast_history');
		expect(button).toBeInTheDocument();

		// Simulate button click
		fireEvent.click(button);

		// Check if onSubmitClick has been called
		expect(onSubmitClick).toHaveBeenCalledTimes(1);
	});
});
