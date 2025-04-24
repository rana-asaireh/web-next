import React from 'react';
import {render, screen} from '@testing-library/react';
import {MantineProvider} from '@mantine/core';
import EmployerProfileSocialMedia from '../../employer-profile-cover/employer-profile-social-media';
import {getSocialButtons} from '@users/_lib/constants/constants';
import {IContactInfo} from '@users/_lib/models/employer-profile.interface';

jest.mock('@users/_lib/constants/constants', () => ({
	getSocialButtons: jest.fn()
}));

describe('EmployerProfileSocialMedia', () => {
	it('should render social media buttons if employerContactData is provided', () => {
		const mockContactInfo: IContactInfo = {
			phoneNumber: 'test',
			addressLine1: 'test',
			addressLine2: 'test',
			facebookUrl: 'https://facebookUrl.com',
			xUrl: 'https://xUrl.com',
			instagramUrl: 'https://instagramUrl.com',
			linkedinUrl: 'https://linkedin.com',
			poBox: 'test'
		};

		(getSocialButtons as jest.Mock).mockReturnValue([
			{
				url: 'https://facebook.com',
				icon: () => <div>Facebook Icon</div>,
				key: 'facebook'
			},
			{
				url: 'https://x.com',
				icon: () => <div>Twitter Icon</div>,
				key: 'x'
			},
			{
				url: 'https://instagram.com',
				icon: () => <div>Instagram Icon</div>,
				key: 'Instagram'
			},
			{
				url: 'https://linkedin.com',
				icon: () => <div>LinkedIn Icon</div>,
				key: 'linkedin'
			}
		]);

		render(
			<MantineProvider>
				<EmployerProfileSocialMedia
					employerContactData={mockContactInfo}
				/>
			</MantineProvider>
		);

		expect(screen.getByText('Facebook Icon')).toBeInTheDocument();
		expect(screen.getByText('Twitter Icon')).toBeInTheDocument();
		expect(screen.getByText('LinkedIn Icon')).toBeInTheDocument();
		expect(screen.getByText('Instagram Icon')).toBeInTheDocument();
	});

	it('should not render anything if employerContactData is not provided', () => {
		const {container} = render(
			<MantineProvider>
				<EmployerProfileSocialMedia employerContactData={undefined} />
			</MantineProvider>
		);

		expect(screen.queryByText('Facebook Icon')).not.toBeInTheDocument();
		expect(screen.queryByText('Twitter Icon')).not.toBeInTheDocument();
		expect(screen.queryByText('LinkedIn Icon')).not.toBeInTheDocument();
		expect(screen.queryByText('Instagram Icon')).not.toBeInTheDocument();
	});
});
