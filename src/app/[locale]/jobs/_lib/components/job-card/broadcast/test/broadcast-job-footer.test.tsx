import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import BroadcastJobFooter from '@jobs/_lib/components/job-card/broadcast/broadcast-job-footer';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));
describe('BroadcastJobFooter', () => {
	const props = {
		onCloseModal: jest.fn(),
		onSubmitClick: jest.fn(),
		t: (key: string) => key
	};

	it('renders close and submit buttons with proper text', () => {
		renderWithMantineProvider(<BroadcastJobFooter {...props} />);

		expect(screen.getByText('cancel')).toBeInTheDocument();
		expect(screen.getByText('broadcast_to_all')).toBeInTheDocument();
	});

	it('calls onCloseModal when close button is clicked', () => {
		renderWithMantineProvider(<BroadcastJobFooter {...props} />);

		fireEvent.click(screen.getByText('cancel'));
		expect(props.onCloseModal).toHaveBeenCalled();
	});

	it('calls onSubmitClick when submit button is clicked', () => {
		renderWithMantineProvider(<BroadcastJobFooter {...props} />);

		fireEvent.click(screen.getByText('broadcast_to_all'));
		expect(props.onSubmitClick).toHaveBeenCalled();
	});
});
