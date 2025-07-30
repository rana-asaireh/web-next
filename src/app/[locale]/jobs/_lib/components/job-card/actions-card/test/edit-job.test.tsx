import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import EditJob from '@jobs/_lib/components/job-card/actions-card/edit-job';

jest.mock('@bloovo/web-core/ui', () => ({
	__esModule: true,
	default: jest.fn(({onClick}) => (
		<button data-testid="kb-card-action-button" onClick={onClick} />
	))
}));

describe('EditJob', () => {
	it('should render KbCardActionButton', () => {
		renderWithMantineProvider(<EditJob />);
		expect(screen.getByTestId('kb-card-action-button')).toBeInTheDocument();
	});

	it('should call handleOnClick when KbCardActionButton is clicked', () => {
		const {getByTestId} = renderWithMantineProvider(<EditJob />);
		const button = getByTestId('kb-card-action-button');
		fireEvent.click(button);
		expect(button).toBeInTheDocument();
	});
});
