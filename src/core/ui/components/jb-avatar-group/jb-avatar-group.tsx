import React from 'react';
import {Avatar} from '@mantine/core';
import classes from '@core/ui/components/jb-avatar-group/style/jb-avatar-group.module.css';
import {IJbAvatarGroupProps} from '@core/ui/components/jb-avatar-group/models/jb-avatar-group.interface';

const JbAvatarGroup: React.FC<IJbAvatarGroupProps> = ({
	avatars,
	numberOfAvatars
}) => {
	return (
		<Avatar.Group spacing={19}>
			{avatars.map(({src, key}) => (
				<Avatar key={key} src={src} />
			))}
			<Avatar
				color="var(--mantine-primary-color-filled)"
				className={classes.numberOfAvatar}
			>
				+{numberOfAvatars}
			</Avatar>
		</Avatar.Group>
	);
};

export default JbAvatarGroup;
