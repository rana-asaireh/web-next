import React from 'react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import {screen} from '@testing-library/react';
import JobseekerPersonalInformation from '@users/_lib/components/jobseeker/jobseeker-personal-information/jobseeker-personal-information';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'jobseeker.personal_information': 'Personal Information',
			'jobseeker.nationality': 'Nationality',
			'jobseeker.marital_status': 'Marital Status',
			'jobseeker.age': 'Age',
			'jobseeker.gender': 'Gender',
			'jobseeker.visa_status': 'Visa Status',
			'jobseeker.driving_licence': 'Driving Licence'
		};
		return translations[key] || key;
	}
}));

jest.mock('@users/_lib/utils/jobseeker-show-profile', () => ({
	getPersonalInformationSchema: () => [
		{label: 'nationality', value: 'Albania'},
		{label: 'marital_status', value: 'Single'},
		{label: 'age', value: '73'},
		{label: 'gender', value: 'Male'},
		{label: 'visa_status', value: 'No visa'},
		{label: 'driving_licence', value: 'False'}
	]
}));

describe('JobseekerPersonalInformation Component', () => {
	test('renders the personal information section with all details', () => {
		const personalInformation = [
			{label: 'nationality', value: 'Albania'},
			{label: 'marital_status', value: 'Single'},
			{label: 'age', value: '73'},
			{label: 'gender', value: 'Male'},
			{label: 'visa_status', value: 'No visa'},
			{label: 'driving_licence', value: 'False'}
		];

		renderWithMantineProvider(
			<JobseekerPersonalInformation
				personalInformation={personalInformation}
			/>
		);

		expect(screen.getByText('personal_information')).toBeInTheDocument();

		expect(screen.getByText('nationality')).toBeInTheDocument();
		expect(screen.getByText('Albania')).toBeInTheDocument();

		expect(screen.getByText('marital_status')).toBeInTheDocument();
		expect(screen.getByText('Single')).toBeInTheDocument();

		expect(screen.getByText('age')).toBeInTheDocument();
		expect(screen.getByText('73')).toBeInTheDocument();

		expect(screen.getByText('gender')).toBeInTheDocument();
		expect(screen.getByText('Male')).toBeInTheDocument();

		expect(screen.getByText('visa_status')).toBeInTheDocument();
		expect(screen.getByText('No visa')).toBeInTheDocument();

		expect(screen.getByText('driving_licence')).toBeInTheDocument();
		expect(screen.getByText('False')).toBeInTheDocument();
	});
});
