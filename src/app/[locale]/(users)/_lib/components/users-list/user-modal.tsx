'use client';

import {ReactNode} from 'react';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	KbInputsRenderer,
	KbBlockquoteMessage,
	InputSchema
} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@settings/_lib/hooks/use-user-modal';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUseUserModalReturn} from '@/app/[locale]/settings/_lib/models/settings.users.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const UserModal = ({
	opened,
	onClose,
	userId,
	websiteSettings,
	isGrantedUsersListType
}: {
	opened: boolean;
	onClose: () => void;
	userId?: string;
	websiteSettings?: IWebsiteSettings;
	isGrantedUsersListType?: boolean;
}): ReactNode => {
	const t = useTranslations('settings_users_list');
	const isEditMode = !!userId;

	const {
		methods,
		baseSchema,
		hiringManagerSchema,
		convertToAdminSchema,
		delegationSchema,
		delegationFormSchema,
		isDelegated,
		isHiringManagerSelected,
		isInternalCandidate,
		isSubmitting,
		error,
		onSubmit
	}: IUseUserModalReturn = useUserModal({
		userId,
		websiteSettings,
		onSuccess: onClose
	});

	const title = isEditMode ? t('update_user_details') : t('create_new_user');

	return (
		<KbModal
			allowedUserTypes={[]}
			opened={opened}
			setOpened={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={isSubmitting}
			modalSchema={{
				title,
				type: 'submit',
				submitLabel: t('create_button_label'),
				closeLabel: t('close_button_label'),
				closeIcon: true
			}}
			onCloseModal={onClose}
		>
			<FormProvider {...methods}>
				<form onSubmit={onSubmit}>
					<Grid>
						{baseSchema.map((schema) => (
							<GridCol
								key={schema.name}
								span={schema.columnsSpan ?? 12}
							>
								<KbInputsRenderer inputSchema={schema} />
							</GridCol>
						))}

						{isInternalCandidate && (
							<GridCol
								span={convertToAdminSchema.columnsSpan ?? 12}
							>
								<KbInputsRenderer
									inputSchema={convertToAdminSchema}
								/>
							</GridCol>
						)}

						{isHiringManagerSelected && (
							<>
								{hiringManagerSchema.map((schema) => (
									<GridCol
										key={schema.name}
										span={schema.columnsSpan ?? 12}
									>
										<KbInputsRenderer
											inputSchema={schema}
										/>
									</GridCol>
								))}
							</>
						)}

						{!isGrantedUsersListType && (
							<GridCol span={12}>
								<KbInputsRenderer
									inputSchema={delegationSchema}
								/>
							</GridCol>
						)}

						{isDelegated && !isGrantedUsersListType && (
							<>
								{delegationFormSchema.map((schema) => (
									<GridCol
										key={schema.name}
										span={schema.columnsSpan ?? 12}
									>
										{schema.inputType ===
										INPUT_TYPE.TEXT ? (
												<GridCol
													span={schema.columnsSpan}
													p="0"
												>
													<Flex align="center" p="0">
														<Text p="0">
															{schema.label}
														</Text>
													</Flex>
												</GridCol>
											) : (
												<KbInputsRenderer
													inputSchema={
													schema as InputSchema
													}
												/>
											)}
									</GridCol>
								))}
							</>
						)}

						{error?.message && (
							<GridCol span={12}>
								<KbBlockquoteMessage>
									{error?.message}
								</KbBlockquoteMessage>
							</GridCol>
						)}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default UserModal;
