import React from 'react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import UploadCV from '../upload-cv';
import {screen} from '@testing-library/react';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'jobs.upload_cv': 'Upload CV',
			'jobs.upload_now': 'Upload Now',
			'jobs.cancel': 'Cancel'
		};
		return translations[key] || key;
	}
}));

jest.mock('@jobs/_lib/components/upload-cv/hooks/use-upload-cv', () => ({
	__esModule: true,
	default: jest.fn(() => ({
		openedUploadCvModal: false,
		handleSubmitUploadCvModal: jest.fn(),
		handleCloseUploadCvModal: jest.fn(),
		setOpenedUploadCvModal: jest.fn()
	}))
}));

describe('UploadCV Component', () => {
	test('renders the UploadCV button', () => {
		renderWithMantineProvider(<UploadCV />);
		expect(screen.getByText('upload_cv')).toBeInTheDocument();
	});
});
