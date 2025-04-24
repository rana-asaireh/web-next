import {screen} from '@testing-library/react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import JobseekerWorkExperienceDetails from '@users/_lib/components/jobseeker/jobseeker-work-experience/work-experience-details/jobseeker-work-experience-details';
jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('ExecutiveManager Component', () => {
	it('renders executive details and view certificate button', () => {
		renderWithMantineProvider(<JobseekerWorkExperienceDetails />);

		expect(screen.getByText('Global Investing House')).toBeInTheDocument();
		expect(
			screen.getByText('Financial Service Sector')
		).toBeInTheDocument();
		expect(
			screen.getByText('Dubai, United Arab Emirates')
		).toBeInTheDocument();
		expect(
			screen.getByText('July 1999 - Mar 2019 (7 years 6 Months)')
		).toBeInTheDocument();
		expect(screen.getByText('view_certificate')).toBeInTheDocument();
	});
});
