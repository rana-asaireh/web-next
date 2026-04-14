'use client';

import React, {Dispatch, SetStateAction} from 'react';
import {useTranslations} from 'next-intl';
import {KbBlockquoteMessage, KbInputsRenderer, TypeModal} from '@bloovo/web-core/ui';
import {Box, SimpleGrid, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getImportOrgStructureSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useOrganizationSettingsImport} from '@settings/_lib/hooks/organization-settings/use-organization-settings-import';

export const OrganizationSettingsImportModal = ({
	opened,
	setOpened
}: {
	opened: boolean;
	setOpened: Dispatch<SetStateAction<boolean>>;
}): React.ReactElement => {
	const t = useTranslations('org_structure_settings');
	const inputSchema = getImportOrgStructureSchema({t});
	const {onSubmit, resetErrors, isSubmitting, methods, error} = useOrganizationSettingsImport({setOpened});
	const errorMassage = error?.message || error?.errors?.[0]?.error?.message;

	const modalSchema = {
		closeIcon: true,
		title: t('import_org_structure'),
		type: 'submit' as TypeModal,
		closeLabel: t('cancel'),
		disabled: isSubmitting,
		submitLabel: t('import')
	};

	return (
		<KbModal
			modalSchema={modalSchema}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={() => {
				setOpened(false);
				resetErrors();
			}}
			setOpened={setOpened}
			opened={opened}
		>
			<FormProvider {...methods}>
				<Stack mb="md">
					<SimpleGrid cols={1}>
						{inputSchema?.map((schema) => (
							<KbInputsRenderer key={schema.name} inputSchema={schema} />
						))}
					</SimpleGrid>
				</Stack>
			</FormProvider>
			{error && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{errorMassage}</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</KbModal>
	);
};
