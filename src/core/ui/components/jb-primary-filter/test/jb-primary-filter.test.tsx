import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbPrimaryFilter from '../jb-primary-filter';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {jobsListPrimaryFilterSchema} from '@jobs/_lib/utils/jobs-list-primary-filter-schema';
import {IJbPrimaryFiltersSchema} from '../models/jb-primary-filter.interface';
import {useTranslations} from 'next-intl';

// Mocking necessary modules and hooks
jest.mock('next/navigation', () => ({
	useRouter: jest.fn(),
	useSearchParams: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'filter.advanced_filter': 'Advanced Filter',
			'filter.country': 'Country',
			'filter.city': 'City'
		};
		return translations[key] || key;
	}
}));

jest.mock('@jobs/_lib/utils/jobs-list-primary-filter-schema', () => ({
	jobsListPrimaryFilterSchema: [
		{
			inputType: 'checkbox',
			name: 'country',
			accordianLabel: 'Country',
			options: [
				{
					id: 'country_uae',
					label: 'United Arab Emirates',
					value: 'uae'
				},
				{
					id: 'country_saudi',
					label: 'Saudi Arabia',
					value: 'saudi'
				}
			],
			direction: 'column',
			size: 'xs',
			isFilterInput: true
		}
		// Additional mock schemas as needed
	]
}));

jest.mock(
	'@/core/utils/validations/schema-validations/form-schema.validation',
	() => ({
		createZodSchema: jest.fn().mockReturnValue({
			country: (value: string) =>
				value ? undefined : 'Country is required'
			// Additional field validation mocks
		}),
		isRequiredField: jest.fn(({validations}) => {
			return !!validations?.some(
				(validation: {rule: string}) => validation.rule === 'required'
			);
		})
	})
);

jest.mock('../hooks/use-jb-primary-filter-status', () => ({
	__esModule: true,
	default: jest.fn(() => ({
		openedValues: [],
		handleAccordionChange: jest.fn()
	}))
}));

jest.mock('../hooks/use-update-query-params', () => ({
	__esModule: true,
	default: jest.fn()
}));

describe('JbPrimaryFilter Component', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});
	const t = useTranslations('filter');

	test('renders form inputs based on schema', () => {
		renderWithMantineProvider(
			<JbPrimaryFilter
				filtersSchema={
					jobsListPrimaryFilterSchema({
						t
					}) as IJbPrimaryFiltersSchema[]
				}
			/>
		);

		// Example check for specific input elements rendered based on the schema
		const countryCheckbox = screen.getByText('advanced_filter');
		expect(countryCheckbox).toBeInTheDocument();
	});
});
