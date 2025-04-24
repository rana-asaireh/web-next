import React from 'react';
import {render} from '@testing-library/react';
import {MantineProvider} from '@mantine/core';
import EmployerProfileCard from '../../employer-profile-card/employer-profile-card';

describe('EmployerProfileCard', () => {
	test('renders with children', () => {
		const {getByText} = render(
			<MantineProvider>
				<EmployerProfileCard>
					<div>Test Content</div>
				</EmployerProfileCard>
			</MantineProvider>
		);

		expect(getByText('Test Content')).toBeInTheDocument();
	});

	test('applies the correct Card props', () => {
		const {container} = render(
			<MantineProvider>
				<EmployerProfileCard>
					<div>Test Content</div>
				</EmployerProfileCard>
			</MantineProvider>
		);

		const card = container.querySelector('div');

		if (card) {
			expect(card).toHaveStyle('border:');
		} else {
			throw new Error('Card component not found');
		}
	});
});
