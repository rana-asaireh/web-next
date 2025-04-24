import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import BroadcastJob from '@jobs/_lib/components/job-card/actions-card/broadcast-job';

jest.mock('@jobs/_lib/components/job-card/broadcast/broadcast-form', () => ({
	__esModule: true,
	default: () => <div>Broadcast Form</div>
}));

jest.mock(
	'@jobs/_lib/components/job-card/broadcast/broadcast-avatar-container',
	() => ({
		__esModule: true,
		default: () => <div>Broadcast Avatar Container</div>
	})
);

jest.mock(
	'@jobs/_lib/components/job-card/actions-card/hooks/use-broadcast-job',
	() => ({
		__esModule: true,
		default: () => ({
			openedBroadcastModal: true,
			setOpenedBroadcastModal: jest.fn(),
			handleSubmitBroadCastOpenInfoBroadcast: jest.fn()
		})
	})
);

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('BroadcastJob Component', () => {
	test('opens modal when button is clicked', () => {
		renderWithMantineProvider(<BroadcastJob />);

		fireEvent.click(screen.getByText('broadcast_this_job'));

		expect(screen.getByText(/broadcast_my_job/i)).toBeInTheDocument();
		expect(screen.getByText('Broadcast Form')).toBeInTheDocument();
		expect(
			screen.getByText('Broadcast Avatar Container')
		).toBeInTheDocument();
	});
});
