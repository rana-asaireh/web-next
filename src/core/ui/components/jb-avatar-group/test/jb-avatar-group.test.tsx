import React from 'react';
import JbAvatarGroup from '@core/ui/components/jb-avatar-group/jb-avatar-group';
import {renderWithMantineProvider} from '@/core/utils/testing/render';

const avatars = [
	{src: 'path/to/avatar1.jpg', key: 'avatar1'},
	{src: 'path/to/avatar2.jpg', key: 'avatar2'},
	{src: 'path/to/avatar3.jpg', key: 'avatar3'}
];
describe('JbAvatarGroup component', () => {
	test('renders the correct number of avatars', () => {
		const {getByText, getAllByRole} = renderWithMantineProvider(
			<JbAvatarGroup avatars={avatars} numberOfAvatars={avatars.length} />
		);

		const avatarImages = getAllByRole('img');
		expect(avatarImages.length).toBe(avatars.length);

		const additionalAvatarsText = getByText(`+${avatars.length}`);
		expect(additionalAvatarsText).toBeInTheDocument();
	});
});
