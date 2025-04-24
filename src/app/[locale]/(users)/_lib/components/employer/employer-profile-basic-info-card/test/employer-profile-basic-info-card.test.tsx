import React from 'react';
import {render} from '@testing-library/react';
import JbBasicInfoCard from '@/core/ui/components/jb-basic-info-card/jb-basic-info-card';
import {MantineProvider} from '@mantine/core';

const renderWithProviders = (ui: React.ReactNode) => {
	return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('JbBasicInfoCard Component', () => {
	test('renders with title and subtitle', () => {
		const title = 'Sample Title';
		const subtitle = 'Sample Subtitle';
		const icon = <div>Icon</div>;

		const {getByText} = renderWithProviders(
			<JbBasicInfoCard title={title} subtitle={subtitle} icon={icon} />
		);

		expect(getByText(title)).toBeInTheDocument();
		expect(getByText(subtitle)).toBeInTheDocument();
	});

	test('renders with default props if not provided', () => {
		const icon = <div>Icon</div>;

		const {queryByText} = renderWithProviders(
			<JbBasicInfoCard icon={icon} />
		);

		expect(queryByText('Icon')).toBeInTheDocument();
	});

	test('renders without title and subtitle', () => {
		const icon = <div>Icon</div>;

		const {queryByText} = renderWithProviders(
			<JbBasicInfoCard icon={icon} />
		);

		expect(queryByText('Sample Title')).not.toBeInTheDocument();
		expect(queryByText('Sample Subtitle')).not.toBeInTheDocument();
	});

	test('renders without icon', () => {
		const title = 'Sample Title';
		const subtitle = 'Sample Subtitle';

		const {getByText, queryByText} = renderWithProviders(
			<JbBasicInfoCard title={title} subtitle={subtitle} icon={null} />
		);

		expect(getByText(title)).toBeInTheDocument();
		expect(getByText(subtitle)).toBeInTheDocument();

		expect(queryByText('Icon')).not.toBeInTheDocument();
	});

	test('renders with custom gap', () => {
		const title = 'Sample Title';
		const subtitle = 'Sample Subtitle';
		const icon = <div>Icon</div>;

		const {getByText} = renderWithProviders(
			<JbBasicInfoCard
				title={title}
				subtitle={subtitle}
				icon={icon}
				gap="lg"
			/>
		);

		expect(getByText(title)).toBeInTheDocument();
		expect(getByText(subtitle)).toBeInTheDocument();
	});
});
