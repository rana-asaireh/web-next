import React from 'react';
import {screen} from '@testing-library/react';
import HeaderActionBar from '../header-action-bar';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import {usePathname, useRouter} from 'next/navigation';
import {useMantineTheme} from '@mantine/core';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'auth.sign_in': 'Sign In',
			'auth.register': 'Register'
		};
		return translations[key] || key;
	}
}));

jest.mock('next/navigation', () => ({
	usePathname: jest.fn(),
	useRouter: jest.fn(),
	useParams: jest.fn(),
	useSearchParams: jest.fn()
}));

jest.mock('@mantine/core', () => {
	const originalModule = jest.requireActual('@mantine/core');
	return {
		__esModule: true,
		...originalModule,
		useMantineTheme: jest.fn()
	};
});

jest.mock('@bloovo/web-core/utils', () => ({
	getActiveLinkStyle: ({
		href,
		pathname
	}: {
		href: string;
		pathname: string;
	}) => {
		return href === pathname ? 'active-style' : 'inactive-style';
	}
}));

describe('HeaderActionBar Component', () => {
	beforeEach(() => {
		(usePathname as jest.Mock).mockReturnValue('/login');
		(useRouter as jest.Mock).mockReturnValue({
			push: jest.fn(),
			prefetch: jest.fn()
		});
		(useMantineTheme as jest.Mock).mockReturnValue({
			colors: {
				misc: ['#000', '#111', '#222', '#333', '#444', '#555', '#666']
			}
		});
	});

	test('renders the links', () => {
		renderWithMantineProvider(<HeaderActionBar />);

		const signInLink = screen.getByText('sign_in');
		const registerLink = screen.getByText('register');

		expect(signInLink).toBeInTheDocument();
		expect(registerLink).toBeInTheDocument();
	});
});
