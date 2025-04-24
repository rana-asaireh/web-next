import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import BroadcastForm from '@jobs/_lib/components/job-card/broadcast/broadcast-form';

jest.mock('@core/ui/components/jb-inputs-renderer/jb-inputs-renderer', () => ({
	__esModule: true,
	default: ({inputSchema}: {inputSchema: InputSchema}) => (
		<input placeholder={inputSchema.label} />
	)
}));

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('BroadcastForm Component', () => {
	test('renders all input fields correctly', () => {
		renderWithMantineProvider(<BroadcastForm />);

		expect(screen.getByPlaceholderText('location')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('age_group')).toBeInTheDocument();
		expect(
			screen.getByPlaceholderText('years_of_experience')
		).toBeInTheDocument();
	});
});
