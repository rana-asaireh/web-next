import React from 'react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JbDangerContent from '@core/ui/components/jb-danger-modal/jb-danger-content';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('JbDangerContent', () => {
	it('should render correctly with given props', () => {
		const {getByText} = renderWithMantineProvider(
			<JbDangerContent title="Test Title" />
		);

		expect(getByText('Test Title')).toBeInTheDocument();
		expect(
			getByText('are_you_sure_you_want_to_delete_this')
		).toBeInTheDocument();
	});

	it('should render the body when provided', () => {
		const {getByText} = renderWithMantineProvider(
			<JbDangerContent title="Test Title" body="Custom Body Content" />
		);

		expect(getByText('Custom Body Content')).toBeInTheDocument();
	});
});
