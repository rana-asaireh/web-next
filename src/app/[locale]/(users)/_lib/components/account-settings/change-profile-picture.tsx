'use client';

import React, {ReactNode, useEffect, useRef} from 'react';
import {Stack, Grid, GridCol} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useChangeProfilePicture} from '@users/_lib/hooks/account-settings/use-change-profile-picture';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Text} from '@mantine/core';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {FieldValues} from 'react-hook-form';
// import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';

const ChangeProfilePicture = (): ReactNode => {
	const t = useTranslations('account_settings');
	const {userFullData} = useCurrentUserContext();
	const {isUploading, onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const {
		error,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture,
		loading,
		loadingRemove,
		changeProfilePictureSchema
	} = useChangeProfilePicture({
		t
	});
	const methods = useZodForm({
		inputSchema: changeProfilePictureSchema,
		defaultValues: {
			uploadedFile: userFullData?.profile_picture || ''
		} as FieldValues
	});

	// Sync form when userFullData changes
	// Skip sync during deletion to prevent resetting form back
	useEffect(() => {
		if (!userFullData || isDeletingRef.current) return;
		methods.reset({
			uploadedFile: userFullData?.profile_picture || ''
		});
		// Update previousFileValueRef when syncing
		previousFileValueRef.current = userFullData?.profile_picture || '';
	}, [userFullData, methods]);

	// Track if we're currently deleting to prevent update from triggering
	const isDeletingRef = useRef<boolean>(false);
	// Track previous value to detect changes
	const previousFileValueRef = useRef<string | object | undefined>(userFullData?.profile_picture || '');
	// Handle file deletion from delete button
	const handleFileDeleted = async (_data: {fileId: string}) => {
		// Set deleting flag to prevent useEffect from triggering update
		isDeletingRef.current = true;
		// Reset form to empty immediately to prevent useEffect from seeing old value
		methods.reset({
			uploadedFile: ''
		});
		previousFileValueRef.current = '';
		// Update profile picture to empty
		await handleRemoveProfilePicture({
			methods
		});
		// Wait a bit to ensure mutate completes and userFullData updates before allowing updates again
		setTimeout(() => {
			isDeletingRef.current = false;
		}, 1000);
	};
	// Handle file upload/removal automatically
	const uploadedFile = methods.watch('uploadedFile');
	useEffect(() => {
		// Skip during deletion to prevent triggering update after deletion
		if (isDeletingRef.current) return;
		// Skip if uploading or loading
		if (isUploading || loading || loadingRemove) return;
		// Skip if value hasn't changed
		if (uploadedFile === previousFileValueRef.current) return;
		// Skip if it matches current user profile picture (already synced)
		if (uploadedFile === userFullData?.profile_picture) {
			previousFileValueRef.current = uploadedFile;

			return;
		}
		// Store previous value
		const previousValue = previousFileValueRef.current;
		previousFileValueRef.current = uploadedFile;
		// Handle file removal (empty string or null)
		if (uploadedFile === '' || uploadedFile === null || uploadedFile === undefined) {
			// Only trigger if there was a previous value (not initial load) and we're not deleting
			if (
				previousValue &&
				previousValue !== '' &&
				previousValue !== userFullData?.profile_picture &&
				!isDeletingRef.current
			) {
				handleRemoveProfilePicture({
					methods
				});
			}

			return;
		}
		// Handle file upload response with file_key
		if (typeof uploadedFile === 'object' && uploadedFile !== null) {
			const fileKey =
				(uploadedFile as {file_key?: string})?.file_key ||
				(uploadedFile as {_id?: string})?._id ||
				(uploadedFile as {id?: string})?.id;

			if (fileKey && typeof fileKey === 'string') {
				handleUpdateProfilePicture({
					fileKey
				});
			}
		} else if (typeof uploadedFile === 'string' && uploadedFile) {
			// Handle existing file key (when form is initialized or changed)
			// Only update if it's different from current profile picture and not empty
			if (uploadedFile !== userFullData?.profile_picture && uploadedFile !== '') {
				handleUpdateProfilePicture({
					fileKey: uploadedFile
				});
			}
		}
	}, [
		uploadedFile,
		userFullData?.profile_picture,
		isUploading,
		loading,
		loadingRemove,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture,
		methods
	]);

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
