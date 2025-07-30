import React from 'react';
import {screen} from '@testing-library/react';
import JobseekerOtherInformation from '@users/_lib/components/jobseeker/jobseeker-other-information/jobseeker-other-information';
import {renderWithMantineProvider} from '@bloovo/web-core/utils';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'jobseeker.other_information': 'Other Information'
		};
		return translations[key] || key;
	}
}));

describe('OtherInformation Component', () => {
	test('renders the other information section with all cards', () => {
		renderWithMantineProvider(<JobseekerOtherInformation />);

		expect(screen.getByText('other_information')).toBeInTheDocument();

		for (let i = 1; i <= 6; i++) {
			expect(screen.getByText(`label ${i}`)).toBeInTheDocument();
			expect(screen.getByText(`value ${i}`)).toBeInTheDocument();
		}
	});
});
