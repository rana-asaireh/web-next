'use client';

import {ReactNode} from 'react';
import {Grid, GridCol} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {
	UseUserModalReturn,
	useUserModal
} from '@settings/_lib/hooks/use-user-modal';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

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
	}: UseUserModalReturn = useUserModal({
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
				submitLabel: t('submit')
			}}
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
										<KbInputsRenderer
											inputSchema={schema}
										/>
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
