'use client';

import React, {useState, useEffect} from 'react';
import {Center, ThemeIcon} from '@mantine/core';
import Image from 'next/image';
import classes from './styles/employer-profile-cover.module.css';
import {IconPhotoFilled} from '@tabler/icons-react';
import useFetchEmployerData from '@users/_lib/hooks/use-fetch-employer-data';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';

const EmployerProfileCoverPicture: React.FC = () => {
	const {employerData} = useFetchEmployerData();
	const [coverPictureUrl, setCoverPictureUrl] = useState<string | null>(null);
	const {coverPicture} = employerData as IEmployer;
	const fetchCoverPictureUrl = async () => {
		if (employerData?.coverPicture) {
			const url = getStreamableFileUrl({id: employerData.coverPicture});
			setCoverPictureUrl(url);
		}
	};

	useEffect(() => {
		if (coverPicture) {
			fetchCoverPictureUrl();
		}
	}, [coverPicture]);

	return (
		<>
			{coverPicture && coverPictureUrl ? (
				<Center h={373} className={classes.ProfileCoverPosition}>
					<Image
						src={coverPictureUrl}
						fill
						alt="Cover"
						className="image-fit-contain"
					/>
				</Center>
			) : (
				<Center h={373} bg={LAYOUT_COLORS.DEFAULT_AVATAR_BG}>
					<ThemeIcon
						color={LAYOUT_COLORS.DEFAULT_AVATAR_BG}
						size={100}
						variant="subtle"
					>
						<IconPhotoFilled size={100} color="#fff" />
					</ThemeIcon>
				</Center>
			)}
		</>
	);
};

export default EmployerProfileCoverPicture;
