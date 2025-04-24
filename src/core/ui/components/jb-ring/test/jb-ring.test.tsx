import React from 'react';
import {screen} from '@testing-library/react';
import JbRing from '@/core/ui/components/jb-ring/jb-ring';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

const ringValue = 50;
const ringLabel = 'AI Matching Percentage';

test('renders JbRing with ring progress and ringLabel', () => {
	renderWithMantineProvider(<JbRing value={ringValue} label={ringLabel} />);

	expect(screen.getByText('50%')).toBeInTheDocument();

	expect(screen.getByText(ringLabel)).toBeInTheDocument();
});
