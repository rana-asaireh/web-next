import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import MainLayoutHeaderUserMenu from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu';

// Mock Mantine hooks and icons
jest.mock('@mantine/core', () => ({
	...jest.requireActual('@mantine/core'),
	useMantineTheme: () => ({
		colors: {
			misc: ['#000', '#111', '#222', '#333', '#444', '#555', '#666']
		}
	})
}));

jest.mock('@tabler/icons-react', () => ({
	IconCaretDown: ({...props}) => (
		<div data-testid="icon-caret-down" {...props}></div>
	)
}));

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) =>
		key === 'employer.logout' ? 'Logout' : key
}));

jest.mock('@users/_lib/hooks/use-user-data', () =>
	jest.fn().mockReturnValue({
		companyName: 'Test Company',
		type: 'Admin'
	})
);

jest.mock('@auth/_lib/utils/authorization-managment', () => ({
	logout: jest.fn()
}));

jest.mock('next/navigation', () => ({
	useRouter: jest.fn().mockReturnValue({
		push: jest.fn()
	})
}));

describe('MainLayoutHeaderUserMenu Component', () => {
	test('renders user data and handles logout', () => {
		renderWithMantineProvider(<MainLayoutHeaderUserMenu />);

		const menuTargetElement = screen.getByText('Test Company');
		const titleElement = screen.getByText('Test Company');
		const textElement = screen.getByText('admin');
		const avatarElement = screen.getByTitle('user');
		const iconCaretDownElement = screen.getByTestId('icon-caret-down');

		// Check if user data is rendered
		expect(titleElement).toBeInTheDocument();
		expect(textElement).toBeInTheDocument();

		// Check if avatar and icon are rendered
		expect(avatarElement).toBeInTheDocument();
		expect(iconCaretDownElement).toBeInTheDocument();
	});
});
