'use client';

import React from 'react';
import {Stack, Grid, GridCol, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useChangeProfilePicture} from '@users/_lib/hooks/account-settings/use-change-profile-picture';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';

const ChangeProfilePicture = (): React.ReactElement => {
	const {onFileUploadStart} = useFileUpload();
	const {error, methods, handleFileUploadEnd, handleFileDeleted} = useChangeProfilePicture();

	return (
		<FormProvider {...methods}>
			<Stack gap="lg">
				<Grid gutter="lg">
					<GridCol h="250px" pt="md">
						<KbInputsRenderer
							inputSchema={getChangeProfilePictureSchema()[0]}
							onFileUploadStart={onFileUploadStart}
							onFileUploadEnd={handleFileUploadEnd}
							onFileDeleted={handleFileDeleted}
						/>
					</GridCol>
				</Grid>
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
					</KbBlockquoteMessage>
				)}
			</Stack>
		</FormProvider>
	);
};

export default ChangeProfilePicture;
