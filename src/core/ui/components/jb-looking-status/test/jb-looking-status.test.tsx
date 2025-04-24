import React from 'react';
import {screen} from '@testing-library/react';
import {getLookingStatusContent} from '@/core/utils/looking-status';
import JbLookingStatus from '../jb-looking-status';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('@/core/utils/looking-status', () => ({
	getLookingStatusContent: jest.fn()
}));

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));
describe('JbLookingStatus', () => {
	it('renders the correct status label and color', () => {
		(getLookingStatusContent as jest.Mock).mockReturnValue({
			statusBarBg: ['#ff0000', '#00ff00', '#0000ff'],
			statusLabel: 'Actively',
			statusLabelColor: '#ff0000'
		});

		renderWithMantineProvider(<JbLookingStatus lookingStatusLevel={1} />);

		const statusLabel = screen.getByText('Actively');
		expect(statusLabel).toBeInTheDocument();
		expect(statusLabel).toHaveStyle({color: '#ff0000'});
	});
});
