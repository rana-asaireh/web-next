import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import BroadcastForm from '@jobs/_lib/components/job-card/broadcast/broadcast-form';
import {InputSchema} from '@bloovo/web-core/ui';

jest.mock('@bloovo/web-core/ui', () => ({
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
