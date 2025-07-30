import React from 'react';
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import {MantineProvider} from '@mantine/core';
import EmployerProfileHead from '../employer-profile-head';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

const renderWithProviders = (ui: React.ReactElement) => {
	return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('EmployerProfileHead', () => {
	it('should render the component and display correct text', () => {
		renderWithProviders(<EmployerProfileHead />);

		expect(screen.getByText('company_profile')).toBeInTheDocument();
		expect(screen.getByText('edit_profile')).toBeInTheDocument();
	});

	it('should render KbButton with correct props', () => {
		renderWithProviders(<EmployerProfileHead />);

		const button = screen.getByText('edit_profile');
		expect(button).toBeInTheDocument();
	});
});
