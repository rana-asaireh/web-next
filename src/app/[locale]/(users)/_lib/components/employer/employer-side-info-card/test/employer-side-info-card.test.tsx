import React from 'react';
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import {MantineProvider} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import EmployerSideCardContentBody from '../employer-side-card-content-body';

const mockProfileInfo = {
	name: 'test',
	position: 'test',
	company: 'test',
	email: 'test@t.com'
};

const mockTitle = 'Profile Information';
const renderWithProvider = (component: React.ReactNode) => {
	return render(<MantineProvider>{component}</MantineProvider>);
};

describe('EmployerSideCardContentBody', () => {
	test('renders title and profile information', () => {
		renderWithProvider(
			<EmployerSideCardContentBody
				title={mockTitle}
				profileInfo={mockProfileInfo}
			/>
		);

		const titleElement = screen.getByText(mockTitle);
		expect(titleElement).toBeInTheDocument();

		Object.entries(mockProfileInfo).forEach(([key, value]) => {
			const elements = screen.getAllByText(value);
			expect(elements.length).toBeGreaterThan(0);
			elements.forEach((element) => {
				expect(element).toBeInTheDocument();
				expect(element).toHaveStyle(
					`color: ${LAYOUT_COLORS.SUB_HEADING}`
				);
			});
		});
	});
});
