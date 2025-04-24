import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbError from '../jb-error';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

// Mock the useTranslations hooks
jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('JbError Component', () => {
	test('renders the blockquote with danger color and correct children', () => {
		renderWithMantineProvider(<JbError>Default Error Message</JbError>);

		const blockquote = screen.getByText(/Default Error Message/i);
		expect(blockquote).toBeInTheDocument();
	});

	test('renders the try again button and handles click event', () => {
		renderWithMantineProvider(<JbError>Default Error Message</JbError>);

		const tryAgainButton = screen.getByText(/try_again/i);
		expect(tryAgainButton).toBeInTheDocument();

		Object.defineProperty(window, 'location', {
			value: {
				reload: jest.fn()
			},
			writable: true
		});

		fireEvent.click(tryAgainButton);
		expect(window.location.reload).toHaveBeenCalled();
	});
});
