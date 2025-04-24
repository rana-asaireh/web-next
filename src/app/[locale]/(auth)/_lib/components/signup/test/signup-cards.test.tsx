import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {useTranslations} from 'next-intl';
import SignupCards from '@auth/_lib/components/signup/signup-cards';
import {getRegisterCards} from '../signup-form-cards';

jest.mock('next-intl', () => ({
	useTranslations: jest.fn()
}));

jest.mock('../signup-form-cards', () => ({
	getRegisterCards: jest.fn()
}));

interface SignupCardProps {
	icon: React.ReactNode;
	title: string;
	isSelected: boolean;
	onClick: () => void;
}

jest.mock('../signup-card', () => ({
	__esModule: true,
	default: ({icon, title, isSelected, onClick}: SignupCardProps) => (
		<div
			data-testid={`card-${title}`}
			style={{border: isSelected ? '2px solid blue' : '1px solid gray'}}
			onClick={onClick}
		>
			{icon}
			{title}
		</div>
	)
}));

describe('SignupCards Component', () => {
	const mockTranslations = {
		'auth.label1': 'Label 1',
		'auth.label2': 'Label 2'
	};

	type TranslationKeys = keyof typeof mockTranslations;

	const mockCards = [
		{icon: <svg data-testid="icon-1" />, title: 'Label 1'},
		{icon: <svg data-testid="icon-2" />, title: 'Label 2'}
	];

	beforeEach(() => {
		(useTranslations as jest.Mock).mockImplementation(
			() => (key: TranslationKeys) => mockTranslations[key]
		);
		(getRegisterCards as jest.Mock).mockReturnValue(mockCards);
	});

	test('renders all cards correctly', () => {
		renderWithMantineProvider(<SignupCards />);

		const card1 = screen.getByTestId('card-Label 1');
		const card2 = screen.getByTestId('card-Label 2');

		expect(card1).toBeInTheDocument();
		expect(card2).toBeInTheDocument();
	});

	test('handles card selection correctly', () => {
		renderWithMantineProvider(<SignupCards />);

		const card1 = screen.getByTestId('card-Label 1');
		const card2 = screen.getByTestId('card-Label 2');

		// Initially, the first card should be selected
		expect(card1).toHaveStyle('border: 2px solid blue');
		expect(card2).toHaveStyle('border: 1px solid gray');

		// Click the second card
		fireEvent.click(card2);

		// Now, the second card should be selected
		expect(card1).toHaveStyle('border: 1px solid gray');
		expect(card2).toHaveStyle('border: 2px solid blue');
	});
});
