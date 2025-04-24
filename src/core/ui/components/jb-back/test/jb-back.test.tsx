import React from 'react';
import {screen, fireEvent} from '@testing-library/react';

import {useRouter} from 'next/navigation';
import JbBack from '@core/ui/components/jb-back/jb-back';
import {renderWithMantineProvider} from '@core/utils/testing/render';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'core.back': 'Back'
		};
		return translations[key] || key;
	}
}));

jest.mock('next/navigation', () => ({
	useRouter: jest.fn()
}));

const mockedUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;

describe('JbBack Component', () => {
	beforeEach(() => {
		// Reset all mocks before each test
		mockedUseRouter.mockReset();
	});

	it('renders with default title', () => {
		renderWithMantineProvider(<JbBack />);
		expect(screen.getByText('back')).toBeInTheDocument();
	});

	it('renders with custom title', () => {
		renderWithMantineProvider(<JbBack title="Go Back" />);
		expect(screen.getByText('Go Back')).toBeInTheDocument();
	});

	it('calls router.back when no route is provided', () => {
		const mockBack = jest.fn();
		mockedUseRouter.mockReturnValue({
			back: mockBack,
			push: jest.fn()
		} as any);

		renderWithMantineProvider(<JbBack />);

		fireEvent.click(screen.getByTitle('IconArrowLeft'));

		expect(mockBack).toHaveBeenCalled();
	});

	it('navigates to the specified route', () => {
		const mockPush = jest.fn();
		mockedUseRouter.mockReturnValue({
			back: jest.fn(),
			push: mockPush
		} as any);

		renderWithMantineProvider(<JbBack route="/home" />);

		fireEvent.click(screen.getByTitle('IconArrowLeft'));

		expect(mockPush).toHaveBeenCalledWith('/home');
	});
});
