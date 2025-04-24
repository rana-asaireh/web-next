import React from 'react';
import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';

const MockComponent1 = () => (
	<div data-testid="mock-component-1">Component 1</div>
);
const MockComponent2 = () => (
	<div data-testid="mock-component-2">Component 2</div>
);

describe('JbListPrimaryCardActionButtons', () => {
	const actionsCardSchema: IJobCardActionButton[] = [
		{name: 'action1', Component: MockComponent1},
		{name: 'action2', Component: MockComponent2}
	];

	it('should render all action components', () => {
		renderWithMantineProvider(
			<JbListPrimaryCardActionButtons
				actionsCardSchema={actionsCardSchema}
			/>
		);
		expect(screen.getByTestId('mock-component-1')).toBeInTheDocument();
		expect(screen.getByTestId('mock-component-2')).toBeInTheDocument();
	});
});
