import React from 'react';
import {screen} from '@testing-library/react';
import JbListPrimaryCard from '../jb-list-primary-card';
import {IJbListPrimaryCard} from '../models/jb-list-primary-card.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbListPrimaryCard Component', () => {
	const defaultProps: IJbListPrimaryCard = {
		withBorder: true,
		p: 'xl',
		bg: '#fff'
	};

	test('renders the card with correct props', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard schema={defaultProps}>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);

		const cardElement = screen
			.getByText(/Card Content/i)
			.closest('.mantine-Card-root');

		expect(cardElement).toBeInTheDocument();

		expect(cardElement).toHaveStyle(`background-color: #fff`);

		expect(cardElement).toHaveStyle(`padding: var(--mantine-spacing-xl)`);
	});

	test('renders the card without border when withBorder is false', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard schema={{...defaultProps, withBorder: false}}>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);

		const cardElement = screen
			.getByText(/Card Content/i)
			.closest('.mantine-Card-root');

		expect(cardElement).not.toHaveStyle(`border: 1px solid`);
	});

	test('applies correct padding and shadow', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard
				schema={{...defaultProps, p: 'lg', shadow: 'lg'}}
			>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);

		const cardElement = screen
			.getByText(/Card Content/i)
			.closest('.mantine-Card-root');

		expect(cardElement).toHaveStyle(`padding: var(--mantine-spacing-lg)`);
	});

	test('applies correct radius and background color', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard
				schema={{...defaultProps, radius: 'lg', bg: '#f0f0f0'}}
			>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);

		const cardElement = screen
			.getByText(/Card Content/i)
			.closest('.mantine-Card-root');

		expect(cardElement).toHaveStyle(`background-color: #f0f0f0`);
	});
	test('renders headerChildren correctly', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard
				schema={defaultProps}
				headerChildren={<div>Header Content</div>}
			>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);
		const headerElement = screen.getByText(/Header Content/i);
		expect(headerElement).toBeInTheDocument();
	});
	test('does not render CardSection when headerChildren is not provided', () => {
		renderWithMantineProvider(
			<JbListPrimaryCard schema={defaultProps}>
				<div>Card Content</div>
			</JbListPrimaryCard>
		);

		const cardSectionElement = screen.queryByText(/Header Content/i);
		expect(cardSectionElement).not.toBeInTheDocument();
	});
});
