'use client';

import React from 'react';
import {IconLinkPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useBulkLinkCandidateSearch from '@graduates/_lib/hooks/use-bulk-link-candidate-search';
import {Box, Text, Stack} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {FieldValues, FormProvider} from 'react-hook-form';
import {KbButton, KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getGraduateSearchCardActionsSchema} from '@graduates/_lib/utils/graduate-search-schema';
import {useGraduateBulkSelection} from '@graduates/_lib/hooks/use-graduate-bulk-selection';
import {ILinkCandidateWithCompany} from '@graduates/_lib/models/graduate-search-list.interface';

const BulkLinkCandidateModal = (): React.ReactNode => {
	const t = useTranslations('graduates_search');
	const graduateSearchCardActionsSchema = getGraduateSearchCardActionsSchema({t});
	const methods = useZodForm({inputSchema: graduateSearchCardActionsSchema});
	const {selectedIds, isSelectAllPages, clearSelection} = useGraduateBulkSelection({});
	const {opened, open, handleClose, handleSubmit, error, isSubmitted} = useBulkLinkCandidateSearch({methods});

	const handleFormSubmit = (data: FieldValues) => {
		handleSubmit({
			isSelectAllPagesSelected: isSelectAllPages,
			candidatesIds: selectedIds,
			payload: {...(data as ILinkCandidateWithCompany)},
			onSuccessClearSelection: clearSelection,
			t
		});
	};

	return (
		<>
			<KbButton
				schema={{
					leftSection: <IconLinkPlus size={18} />,
					variant: 'linkOutline',
					label: t('link_selected_candidates'),
					fullWidth: false
				}}
				onClick={open}
			/>
			<FormProvider {...methods}>
				<KbModal
					modalSchema={{title: t('link_candidate_with_company')}}
					opened={opened}
					onCloseModal={handleClose}
					onSubmitClick={methods.handleSubmit(handleFormSubmit)}
					isModalFooterDisabled={isSubmitted}
				>
					<form onSubmit={methods.handleSubmit(handleFormSubmit)}>
						<Stack>
							{graduateSearchCardActionsSchema.map((schema) => (
								<KbInputsRenderer key={schema.name} inputSchema={schema} />
							))}
						</Stack>
					</form>
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</KbModal>
			</FormProvider>
		</>
	);
};

export default BulkLinkCandidateModal;
