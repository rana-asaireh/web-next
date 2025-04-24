import {screen} from '@testing-library/react';
import JobseekerProjects from '@users/_lib/components/jobseeker/jobseeker-projects/jobseeker-projects';
import {renderWithMantineProvider} from '@/core/utils/testing/render';
import {IFormattedProjects} from '@users/_lib/models/jobseeker.interface';

const sampleProjects: IFormattedProjects[] = [
	{
		_id: '6716b62a1826a2c13936ba35',
		title: 'title',
		description: 'description'
	}
];

jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key
}));

describe('JobseekerProjects', () => {
	it('renders projects correctly when data is available', () => {
		renderWithMantineProvider(
			<JobseekerProjects projects={sampleProjects} />
		);

		expect(screen.getByText('title')).toBeInTheDocument();
		expect(screen.getByText('description')).toBeInTheDocument();
		expect(screen.queryByText('no_available_data')).not.toBeInTheDocument();
	});

	it('renders "No Result" when no projects are available', () => {
		renderWithMantineProvider(<JobseekerProjects projects={[]} />);

		expect(screen.getByText('no_available_data')).toBeInTheDocument();
	});
});
