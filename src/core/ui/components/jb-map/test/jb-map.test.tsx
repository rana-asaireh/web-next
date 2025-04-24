import React from 'react';
import {screen} from '@testing-library/react';
import JbMap from '../jb-map';
import useJbMap from '../hooks/use-jb-map';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

// Mock the dynamic imports
jest.mock('@react-google-maps/api', () => ({
	GoogleMap: ({children}: {children: React.ReactNode}) => (
		<div>{children}</div>
	),
	Marker: () => <div>Marker</div>
}));

// Mock the useTranslations hooks
jest.mock('next-intl', () => ({
	useTranslations: jest.fn().mockReturnValue((key: string) => key)
}));

// Mock the useJbMap hooks
jest.mock('../hooks/use-jb-map');

describe('JbMap Component', () => {
	test('renders the error message when there is an error', () => {
		(useJbMap as jest.Mock).mockReturnValue({
			position: null,
			error: 'An error occurred',
			isLoaded: true,
			loadError: null
		});

		renderWithMantineProvider(<JbMap address="test address" />);

		expect(screen.getByText(/an error occurred/i)).toBeInTheDocument();
	});
});
