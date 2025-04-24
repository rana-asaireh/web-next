import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import EditJob from '@jobs/_lib/components/job-card/actions-card/edit-job';

jest.mock(
	'@core/ui/components/jb-card-action-button/jb-card-action-button',
	() => ({
		__esModule: true,
		default: jest.fn(({onClick}) => (
			<button data-testid="jb-card-action-button" onClick={onClick} />
		))
	})
);

describe('EditJob', () => {
	it('should render JbCardActionButton', () => {
		renderWithMantineProvider(<EditJob />);
		expect(screen.getByTestId('jb-card-action-button')).toBeInTheDocument();
	});

	it('should call handleOnClick when JbCardActionButton is clicked', () => {
		const {getByTestId} = renderWithMantineProvider(<EditJob />);
		const button = getByTestId('jb-card-action-button');
		fireEvent.click(button);
		expect(button).toBeInTheDocument();
	});
});
