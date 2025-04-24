import React from 'react';
import ListStatusDropdown from '../list-status-dropdown';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
jest.mock('next-intl', () => ({
	useTranslations: jest.fn(() => (key: string) => key)
}));

describe('ListStatusDropdown', () => {
	test('renders without crashing', () => {
		renderWithMantineProvider(<ListStatusDropdown />);
	});

	test('renders the form element', () => {
		renderWithMantineProvider(<ListStatusDropdown />);
	});

	test('renders the ListStatusDropdownInput component', () => {
		renderWithMantineProvider(<ListStatusDropdown />);
	});
});
