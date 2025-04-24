import React from 'react';
import {render} from '@testing-library/react';
import JbLogo from '../jb-logo';
import logo from '@public/images/logos/jobbit-logo.webp';

jest.mock('next/image', () => {
	const MockedImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
		<img {...props} />
	);
	MockedImage.displayName = 'MockedImage';
	return MockedImage;
});

describe('JbLogo Component', () => {
	test('renders correctly with default props', () => {
		const {getByAltText} = render(<JbLogo />);

		const logoElement = getByAltText('jobbit-logo');
		expect(logoElement).toBeInTheDocument();
		expect(logoElement).toHaveAttribute('src', logo.src);
		expect(logoElement).toHaveAttribute('height', '55');
		expect(logoElement).toHaveAttribute('width', '165');
		expect(logoElement).toHaveAttribute('loading', 'lazy');
	});

	test('renders correctly with custom props', () => {
		const customSchema = {
			height: 100,
			width: 200,
			fit: 'cover',
			fill: true
		};

		const {getByAltText} = render(<JbLogo schema={customSchema} />);

		const logoElement = getByAltText('jobbit-logo');
		expect(logoElement).toBeInTheDocument();
		expect(logoElement).toHaveAttribute('src', logo.src);
		expect(logoElement).toHaveAttribute('height', '100');
		expect(logoElement).toHaveAttribute('width', '200');
	});
});
