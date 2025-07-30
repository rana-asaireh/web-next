import React from 'react';
import {Group, ActionIcon} from '@mantine/core';
import {getSocialButtons} from '@users/_lib/constants/constants';
import {IContactInfo} from '@users/_lib/models/employer-profile.interface';
import {handleLinkWithHttps} from '@bloovo/web-core/utils';

const EmployerProfileSocialMedia = ({
	employerContactData
}: {
	employerContactData: IContactInfo | undefined;
}): React.ReactNode => {
	if (!employerContactData) {
		return null;
	}

	const profileSocialMediaButtons = getSocialButtons(employerContactData);

	return (
		<Group mt="md" gap="sm">
			{profileSocialMediaButtons.map(({url, icon, key}) => {
				if (!url) {
					return null;
				}
				const Icon = icon;

				return (
					<ActionIcon
						component="a"
						href={handleLinkWithHttps({link: url})}
						target="_blank"
						variant="linkOutline"
						size="sm"
						radius="xs"
						key={key}
					>
						<Icon stroke={1.25} className="primary-color-light" />
					</ActionIcon>
				);
			})}
		</Group>
	);
};

export default EmployerProfileSocialMedia;
