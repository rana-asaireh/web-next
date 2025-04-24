// jb-list-primary-mini-info-card.test.tsx
import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {IMiniInfoCard} from '@core/ui/components/jb-list-primary-mini-info-cards-wrapper/models/jb-list-primary-mini-info-card.interface';
import JbListPrimaryMiniInfoCardsWrapper from '@/core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-list-primary-mini-info-cards-wrapper';

const mockT = (key: string) => key;

const miniInfoCards: IMiniInfoCard[] = [
	{value: 1, label: 'Card 1', clickable: false},
	{value: 2, label: 'Card 2', clickable: true},
	{value: 3, label: 'Card 3', clickable: false},
	{value: 4, label: 'Card 4', clickable: true}
];

describe('JbListPrimaryMiniInfoCardsWrapper Component', () => {
	test('renders the correct number of mini info cards', () => {
		renderWithMantineProvider(
			<JbListPrimaryMiniInfoCardsWrapper
				miniInfoCards={miniInfoCards}
				t={mockT}
			/>
		);
		const cards = screen.getAllByText(/Card/);
		expect(cards).toHaveLength(miniInfoCards.length);
	});

	test('does not wrap unclicked cards with a link', () => {
		renderWithMantineProvider(
			<JbListPrimaryMiniInfoCardsWrapper
				miniInfoCards={miniInfoCards}
				t={mockT}
			/>
		);
		const unlinkedCards = screen
			.getAllByText(/Card/)
			.filter((card) => !card.closest('a'));
		expect(unlinkedCards).toHaveLength(2);
	});
});
