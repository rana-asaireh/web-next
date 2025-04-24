import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {IMiniInfoCard} from '../models/jb-list-primary-mini-info-card.interface';
import JbMiniInfoCard from '../jb-mini-info-card';

describe('JbMiniInfoCard Component', () => {
	const miniInfoCard: IMiniInfoCard = {
		value: 10,
		label: 'Test Label',
		clickable: false
	};

	test('renders the value and label correctly', () => {
		renderWithMantineProvider(<JbMiniInfoCard {...miniInfoCard} />);
		expect(screen.getByText('10')).toBeInTheDocument();
		expect(screen.getByText('Test Label')).toBeInTheDocument();
	});
});
