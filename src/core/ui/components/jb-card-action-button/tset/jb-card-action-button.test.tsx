import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {IconPencilMinus} from '@tabler/icons-react';
import JbCardActionButton from '@core/ui/components/jb-card-action-button/jb-card-action-button';
import {IJbCardActionButton} from '@core/ui/components/jb-card-action-button/models/jb-card-action-button.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbCardActionButton', () => {
	const handleOnClick = jest.fn();

	const props: IJbCardActionButton = {
		icon: IconPencilMinus,
		color: 'blue',
		onClick: handleOnClick
	};

	it('should render correctly with provided props', () => {
		renderWithMantineProvider(<JbCardActionButton {...props} />);
		expect(screen.getByRole('button')).toBeInTheDocument();
		expect(screen.getByTestId('jb-icon')).toBeInTheDocument();
	});

	it('should call onClick handler when clicked', () => {
		renderWithMantineProvider(<JbCardActionButton {...props} />);
		fireEvent.click(screen.getByRole('button'));
		expect(handleOnClick).toHaveBeenCalledTimes(1);
	});
});
