import React from 'react';
import {screen, fireEvent} from '@testing-library/react';
import {FILE_INPUT_TYPE} from '@/core/constants/inputs.constant';
import JbFileUpload from '../jb-file-input';
import {IJbFileUpload} from '../models/jb-file.interface';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

const mockOnChange = jest.fn();

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'core.click_to_upload': 'Click to Upload',
			'core.or_drag_and_drop': 'or Drag and drop',
			'core.only_files_with_max_of_size_mb':
				'Only {acceptedFile} Files with max of size {maxSize}MB',
			'core.delete': 'Delete',
			'core.re_upload': 'Re-Upload'
		};
		return translations[key] || key;
	}
}));

const dropzoneSchema: IJbFileUpload = {
	name: 'file',
	fileInputType: FILE_INPUT_TYPE.DROPZONE,
	showResetButton: true,
	fileUploadCategory: 'picture',
	error: 'File upload error'
};

const buttonSchema: IJbFileUpload = {
	name: 'file',
	label: 'Upload files',
	fileInputType: FILE_INPUT_TYPE.BUTTON,
	showResetButton: true,
	fileUploadCategory: 'picture',
	error: ''
};

const nativeSchema: IJbFileUpload = {
	name: 'file',
	fileInputType: FILE_INPUT_TYPE.NATIVE,
	showResetButton: false,
	accept: 'image/*',
	fileUploadCategory: 'picture',
	multiple: true,
	error: ''
};

describe('JbFileUpload Component', () => {
	beforeEach(() => {
		mockOnChange.mockClear();
	});

	test('renders Dropzone input type correctly', () => {
		renderWithMantineProvider(
			<JbFileUpload
				schema={dropzoneSchema}
				value={[]}
				onChange={mockOnChange}
			/>
		);

		const dropzoneText = screen.getByText('click_to_upload');
		expect(dropzoneText).toBeInTheDocument();
	});

	test('renders Button input type correctly', () => {
		renderWithMantineProvider(
			<JbFileUpload
				schema={buttonSchema}
				value={[]}
				onChange={mockOnChange}
			/>
		);

		const uploadButton = screen.getByText('Upload files');
		expect(uploadButton).toBeInTheDocument();
	});

	test('renders Native input type correctly', () => {
		renderWithMantineProvider(
			<JbFileUpload
				schema={nativeSchema}
				value={[]}
				onChange={mockOnChange}
			/>
		);

		const fileInput = screen.getByRole('button');
		expect(fileInput).toBeInTheDocument();
	});
});
