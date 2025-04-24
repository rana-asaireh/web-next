import React from 'react';
import {screen} from '@testing-library/react';
import AuthWrapper from '../auth-wrapper';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock(
	'@auth/_lib/components/auth-wrapper-background/auth-wrapper-background',
	() =>
		({children}: {children: React.ReactNode}) => (
			<div data-testid="auth-wrapper-background">{children}</div>
		)
);

describe('AuthWrapper Component', () => {
	test('renders children and children2 correctly', () => {
		const childText1 = 'Child 1';
		const childText2 = 'Child 2';

		renderWithMantineProvider(
			<AuthWrapper>
				<div data-testid="child1">{childText1}</div>
				<div data-testid="child2">{childText2}</div>
			</AuthWrapper>
		);

		const authWrapperBackground = screen.getByTestId(
			'auth-wrapper-background'
		);
		const child1 = screen.getByTestId('child1');
		const child2 = screen.getByTestId('child2');

		expect(authWrapperBackground).toBeInTheDocument();
		expect(child1).toBeInTheDocument();
		expect(child1).toHaveTextContent(childText1);
		expect(child2).toBeInTheDocument();
		expect(child2).toHaveTextContent(childText2);
	});

	test('renders correctly without children', () => {
		renderWithMantineProvider(<AuthWrapper />);

		const authWrapperBackground = screen.getByTestId(
			'auth-wrapper-background'
		);

		expect(authWrapperBackground).toBeInTheDocument();
		expect(screen.queryByTestId('child1')).toBeNull();
		expect(screen.queryByTestId('child2')).toBeNull();
	});
});
