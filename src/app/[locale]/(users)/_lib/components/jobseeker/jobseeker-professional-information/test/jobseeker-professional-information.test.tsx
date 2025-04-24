import React from 'react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import {screen} from '@testing-library/react';
import JobseekerProfessionalInformation from '@users/_lib/components/jobseeker/jobseeker-professional-information/jobseeker-professional-information';

// Mock next-intl's useTranslations hooks
jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'jobseeker.professional_information': 'Professional Information',
			'jobseeker.sector_experience': 'Sector Experience',
			'jobseeker.functional_area': 'Functional Area',
			'jobseeker.highest_education': 'Highest Education',
			'jobseeker.preferred_currency': 'Preferred Currency',
			'jobseeker.salary_expectations': 'Salary Expectations'
		};
		return translations[key] || key;
	}
}));

// Mock the getProfessionalInformationSchema function
jest.mock('@users/_lib/utils/jobseeker-profile', () => ({
	getProfessionalInformationSchema: () => [
		{label: 'sector_experience', value: 'Accounting & Auditing'},
		{label: 'functional_area', value: 'Freelancing'},
		{label: 'highest_education', value: 'Bachelor Degree'},
		{label: 'preferred_currency', value: 'United State Dollar'},
		{label: 'salary_expectations', value: '34'}
	]
}));

describe('ProfessionalInformation Component', () => {
	test('renders the professional information section with all details', () => {
		const professionalInformationSchema = [
			{label: 'sector_experience', value: 'Accounting & Auditing'},
			{label: 'functional_area', value: 'Freelancing'},
			{label: 'highest_education', value: 'Bachelor Degree'},
			{label: 'preferred_currency', value: 'United State Dollar'},
			{label: 'salary_expectations', value: '34'}
		];

		renderWithMantineProvider(
			<JobseekerProfessionalInformation
				professionalInformation={professionalInformationSchema}
			/>
		);

		// Check if the section title renders correctly
		expect(
			screen.getByText('professional_information')
		).toBeInTheDocument();

		// Check if all JobseekerProfileMiniCard components are rendered with correct labels and values
		expect(screen.getByText('sector_experience')).toBeInTheDocument();
		expect(screen.getByText('Accounting & Auditing')).toBeInTheDocument();

		expect(screen.getByText('functional_area')).toBeInTheDocument();
		expect(screen.getByText('Freelancing')).toBeInTheDocument();

		expect(screen.getByText('highest_education')).toBeInTheDocument();
		expect(screen.getByText('Bachelor Degree')).toBeInTheDocument();

		expect(screen.getByText('preferred_currency')).toBeInTheDocument();
		expect(screen.getByText('United State Dollar')).toBeInTheDocument();

		expect(screen.getByText('salary_expectations')).toBeInTheDocument();
		expect(screen.getByText('34')).toBeInTheDocument();

		expect(screen.getByText('1 Month')).toBeInTheDocument();

		expect(screen.getByText('Test')).toBeInTheDocument();
	});
});
