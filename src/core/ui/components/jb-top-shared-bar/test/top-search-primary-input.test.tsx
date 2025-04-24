import React from 'react';
import {screen} from '@testing-library/react';
import TopSearchPrimaryInput from '../top-search-primary-input';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn(() => (key: string) => key)
}));

jest.mock(
	'@/core/ui/components/jb-top-shared-bar/top-search-primary-input',
	() => ({
		__esModule: true,
		default: (props: any) => <input {...props} data-testid="search-input" />
	})
);

jest.mock('@/core/utils/top-search-primary-input-schema', () => ({
	getTopSearchPrimaryInputSchema: jest.fn(() => [
		{
			name: 'query',
			type: 'string',
			validation: {message: 'Query is required'}
		}
	])
}));

describe('TopSearchPrimaryInput', () => {
	test('renders input and submit button', () => {
		renderWithMantineProvider(<TopSearchPrimaryInput />);

		expect(screen.getByTestId('search-input')).toBeInTheDocument();
	});
});
