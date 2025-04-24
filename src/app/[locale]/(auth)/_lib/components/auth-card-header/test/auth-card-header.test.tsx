import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import AuthCardHeader from '../auth-card-header';
import {MantineSize, Text, Title} from '@mantine/core';

describe('AuthCardHeader Component', () => {
	const defaultProps = {
		title: <Title data-testid="title">Title</Title>,
		subtitle: <Text data-testid="subtitle">Subtitle</Text>,
		gap: 'md' as MantineSize
	};

	test('renders the title and subtitle correctly', () => {
		renderWithMantineProvider(<AuthCardHeader {...defaultProps} />);

		const titleElement = screen.getByTestId('title');
		const subtitleElement = screen.getByTestId('subtitle');

		expect(titleElement).toBeInTheDocument();
		expect(subtitleElement).toBeInTheDocument();
	});

	test('renders correctly without optional props', () => {
		renderWithMantineProvider(<AuthCardHeader />);

		expect(screen.queryByTestId('title')).toBeNull();
		expect(screen.queryByTestId('subtitle')).toBeNull();
	});
});
