import React from 'react';
import {renderWithMantineProvider} from '@core/utils/testing/render';
import {screen} from '@testing-library/react';
import JobseekerTags from '@users/_lib/components/jobseeker/jobseeker-tags/jobseeker-tags';

// Mock next-intl's useTranslations hooks
jest.mock('next-intl', () => ({
	useTranslations: () => (key: string) => {
		const translations: {[key: string]: string} = {
			'jobseeker.tags': 'Tags'
		};
		return translations[key] || key;
	}
}));

// Mock getTagsSchema function
jest.mock('@users/_lib/utils/jobseeker-show-profile', () => ({
	getTagsSchema: () => [
		{label: 'JavaScript'},
		{label: 'React'},
		{label: 'TypeScript'}
	]
}));

describe('Tags Component', () => {
	test('renders the Tags section with the correct title and tag cards', () => {
		const tagsSchema = [
			{label: 'JavaScript'},
			{label: 'React'},
			{label: 'TypeScript'}
		];
		renderWithMantineProvider(<JobseekerTags tags={tagsSchema} />);

		// Check if the section title renders correctly
		expect(screen.getByText('tags')).toBeInTheDocument();

		// Check if each tag card is rendered correctly
		expect(screen.getByText('JavaScript')).toBeInTheDocument();
		expect(screen.getByText('React')).toBeInTheDocument();
		expect(screen.getByText('TypeScript')).toBeInTheDocument();
	});
});
