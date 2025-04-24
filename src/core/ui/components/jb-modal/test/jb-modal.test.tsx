import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'core.submit': 'submit',
			'core.cancel': 'cancel'
		};
		return translations[key] || key;
	}
}));

describe('jbModalModal', () => {
	const defaultProps = {
		modalSchema: {
			title: 'Test Modal',
			submitLabel: 'submit'
		},
		children: <div>Modal Content</div>,
		opened: true,
		setOpened: jest.fn(),
		onSubmitClick: jest.fn(),
		onCloseModal: jest.fn()
	};

	test('renders the modal with the correct title and content', () => {
		renderWithMantineProvider(<JbModal {...defaultProps} />);

		expect(screen.getByText('Test Modal')).toBeInTheDocument();
		expect(screen.getByText('Modal Content')).toBeInTheDocument();
	});

	test('renders submit and close buttons with correct labels', () => {
		renderWithMantineProvider(<JbModal {...defaultProps} />);
		const closeActionIcon = screen.getByText('cancel');
		const submitActionIcon = screen.getByText('submit');

		expect(submitActionIcon).toBeInTheDocument();
		expect(closeActionIcon).toBeInTheDocument();
	});

	test('calls onCloseModal when the close button is clicked', () => {
		renderWithMantineProvider(<JbModal {...defaultProps} />);

		fireEvent.click(screen.getByText('cancel'));
		expect(defaultProps.onCloseModal).toHaveBeenCalled();
	});

	test('calls onSubmitClick when the submit button is clicked', () => {
		renderWithMantineProvider(<JbModal {...defaultProps} />);

		fireEvent.click(screen.getByText('submit'));
		expect(defaultProps.onSubmitClick).toHaveBeenCalled();
	});

	test('does not render the modal when opened is false', () => {
		const props = {...defaultProps, opened: false};
		renderWithMantineProvider(<JbModal {...props} />);

		expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
		expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
	});
});
