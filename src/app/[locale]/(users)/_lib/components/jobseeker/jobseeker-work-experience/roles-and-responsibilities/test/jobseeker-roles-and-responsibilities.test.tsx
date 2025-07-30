import {renderWithMantineProvider} from '@bloovo/web-core/utils';
import {screen} from '@testing-library/react';
import JobseekerRolesAndResponsibilities from '@users/_lib/components/jobseeker/jobseeker-work-experience/roles-and-responsibilities/jobseeker-roles-and-responsibilities';

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));
describe('RolesAndResponsibilities Component', () => {
	it('renders list of responsibilities', () => {
		renderWithMantineProvider(
			<JobseekerRolesAndResponsibilities rolesAndResponsibilites={[]} />
		);

		expect(
			screen.getByText(
				'Setting the overall direction and goals for the organization'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Developing and implementing strategies to achieve those goals'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Managing the budget and financial performance of the organization'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText('Hiring, training, and managing staff')
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Overseeing the operations and functions of the organization'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Developing and maintaining relationships with customers, partners, and stakeholders'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Making decisions about new products or services, partnerships, or other business opportunities'
			)
		).toBeInTheDocument();
		expect(
			screen.getByText(
				'Representing the organization to the public and media'
			)
		).toBeInTheDocument();
	});
});
