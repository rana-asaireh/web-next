import React from 'react';
import {screen} from '@testing-library/react';
import AuthFormsCard from '../auth-forms-card';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('AuthFormsCard Component', () => {
	const childText = 'Test Child';
	const defaultProps = {
		children: <div data-testid="child">{childText}</div>
	};

	test('renders the children correctly', () => {
		renderWithMantineProvider(<AuthFormsCard {...defaultProps} />);

		const childElement = screen.getByTestId('child');
		expect(childElement).toBeInTheDocument();
		expect(childElement).toHaveTextContent(childText);
	});
});
