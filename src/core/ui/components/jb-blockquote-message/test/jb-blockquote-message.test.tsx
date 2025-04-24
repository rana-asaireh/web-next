import React from 'react';
import {screen} from '@testing-library/react';
import JbBlockquoteMessage from '../jb-blockquote-message';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

describe('JbBlockquoteMessage Component', () => {
	test('renders the blockquote with default color and correct children', () => {
		renderWithMantineProvider(
			<JbBlockquoteMessage>Default Message</JbBlockquoteMessage>
		);

		const blockquote = screen.getByText(/Default Message/i);
		expect(blockquote).toBeInTheDocument();
	});
});
