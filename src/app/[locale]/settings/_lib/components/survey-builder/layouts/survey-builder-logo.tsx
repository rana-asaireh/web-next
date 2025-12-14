'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import {IconBuilding} from '@tabler/icons-react';
import {Center, Flex} from '@mantine/core';
import {ISurveyBuilderLogoProps} from '@/app/[locale]/settings/_lib/models/survey-builder-layout.interface';

export const SurveyBuilderLogo = ({'data-logo-url': logoUrl}: ISurveyBuilderLogoProps): React.ReactElement => {
	const [failedToLoadImage, setFailedToLoadImage] = useState(false);

	const shouldShowLogo = !failedToLoadImage && logoUrl;

	return (
		<Flex align="center" style={{height: '60px'}}>
			{shouldShowLogo ? (
				<div style={{maxHeight: '60px', maxWidth: '150px', position: 'relative', height: '60px'}}>
					<Image
						src={logoUrl}
						alt="Logo"
						fill
						style={{objectFit: 'contain'}}
						unoptimized
						onError={() => setFailedToLoadImage(true)}
					/>
				</div>
			) : (
				<Center w="100%">
					<IconBuilding
						size={29}
						style={{
							opacity: 0.5,
							color: 'var(--mantine-color-primary-6)'
						}}
					/>
				</Center>
			)}
		</Flex>
	);
};
