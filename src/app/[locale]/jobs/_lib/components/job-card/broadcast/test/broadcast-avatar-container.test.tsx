import React from 'react';
import {screen} from '@testing-library/react';
import BroadcastAvatarContainer from '@jobs/_lib/components/job-card/broadcast/broadcast-avatar-container';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));
describe('BroadcastAvatarContainer', () => {
	it('renders avatar group and text correctly', () => {
		renderWithMantineProvider(<BroadcastAvatarContainer />);

		expect(screen.getByText('3,200')).toBeInTheDocument();
		expect(
			screen.getByText('total_people_available_as_per_your_request')
		).toBeInTheDocument();

		const titleElement = screen.getByText('3,200');
		expect(titleElement).toHaveStyle(
			`color: var(--mantine-primary-color-filled)`
		);
		const textElement = screen.getByText(
			'total_people_available_as_per_your_request'
		);
		expect(textElement).toHaveStyle(`color: ${LAYOUT_COLORS.HEADING}`);
	});
});
