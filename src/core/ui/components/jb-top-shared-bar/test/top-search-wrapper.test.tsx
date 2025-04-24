import React from 'react';
import {render, screen} from '@testing-library/react';
import TopSearchWrapper from '../top-search-wrapper';

describe('TopSearchWrapper', () => {
	it('should render children and children2', () => {
		render(
			<TopSearchWrapper
				children={<div data-testid="child1">Child 1</div>}
				children2={<div data-testid="child2">Child 2</div>}
			/>
		);

		expect(screen.getByTestId('child1')).toBeInTheDocument();
		expect(screen.getByTestId('child2')).toBeInTheDocument();
	});

	it('should render only children if children2 is not provided', () => {
		render(
			<TopSearchWrapper
				children={<div data-testid="child1">Child 1</div>}
			/>
		);

		expect(screen.getByTestId('child1')).toBeInTheDocument();
		expect(screen.queryByTestId('child2')).not.toBeInTheDocument();
	});

	it('should render only children2 if children is not provided', () => {
		render(
			<TopSearchWrapper
				children2={<div data-testid="child2">Child 2</div>}
			/>
		);

		expect(screen.getByTestId('child2')).toBeInTheDocument();
		expect(screen.queryByTestId('child1')).not.toBeInTheDocument();
	});

	it('should render nothing if both children and children2 are not provided', () => {
		const {container} = render(<TopSearchWrapper />);

		expect(container).toBeEmptyDOMElement();
	});
});
