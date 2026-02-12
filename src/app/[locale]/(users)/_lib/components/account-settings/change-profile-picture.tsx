'use client';

import React from 'react';
import {Stack, Grid, GridCol, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useChangeProfilePicture} from '@users/_lib/hooks/account-settings/use-change-profile-picture';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useCurrentUserContext} from '@providers/current-user-provider';

const ChangeProfilePicture = (): React.ReactElement => {
	const t = useTranslations();
	const {userFullData} = useCurrentUserContext();
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {error, changeProfilePictureSchema, methods, handleFileDeleted} = useChangeProfilePicture({
		t,
		userFullData,
		isUploading
	});

	return (
		<FormProvider {...methods}>
			<Stack gap="lg">
				<Grid gutter="lg">
					{changeProfilePictureSchema.map((inputSchema) => (
						<GridCol span={inputSchema.columnsSpan || 12} key={inputSchema.name} h="250px">
							<KbInputsRenderer
								inputSchema={inputSchema}
								onFileUploadStart={onFileUploadStart}
								onFileUploadEnd={onFileUploadEnd}
								onFileDeleted={handleFileDeleted}
							/>
						</GridCol>
					))}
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
