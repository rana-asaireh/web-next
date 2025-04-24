import React from 'react';
import JbLink from '../jb-link';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('next/link', () => {
	const Link = ({children, ...props}: {children: React.ReactNode}) => (
		<a {...props}>{children}</a>
	);

	Link.displayName = 'Link';

	return Link;
});

describe('JbLink Component', () => {
	test('renders correctly with required props', () => {
		const {getByText} = renderWithMantineProvider(
			<JbLink href="/test">Test Link</JbLink>
		);

		const linkElement = getByText('Test Link');

		expect(linkElement).toBeInTheDocument();

		expect(linkElement).toHaveAttribute('href', '/test');
	});

	test('renders correctly with all props', () => {
		const customProps = {
			href: '/custom',
			as: '/custom-as',
			locale: 'en',
			color: 'blue'
		};

		const {getByText} = renderWithMantineProvider(
			<JbLink {...customProps}>Custom Link</JbLink>
		);

		const linkElement = getByText('Custom Link');

		expect(linkElement).toBeInTheDocument();

		expect(linkElement).toHaveAttribute('href', '/custom');
	});
});
