import {KbCardActionButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useCandidateCompanyActions} from '@graduates/_lib/hooks/use-candidate-company-actions';
import {ILinkCandidateWithCompany} from '@graduates/_lib/models/graduate-search-list.interface';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getGraduateSearchCardActionsSchema} from '@graduates/_lib/utils/graduate-search-schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IconLinkPlus} from '@tabler/icons-react';
import React from 'react';
import {useDisclosure} from '@mantine/hooks';

const LinkCandidateWithCompany = ({candidateId = ''}: {candidateId?: string}): React.ReactNode => {
	const t = useTranslations('graduates_search');
	const [isOpenedLinkCandidateModal, {open: handleModalOpen, close: handleModalClose}] = useDisclosure(false);
	const {handleSubmit} = useCandidateCompanyActions({handleModalClose, candidateId});
	const graduateSearchCardActionsSchema = getGraduateSearchCardActionsSchema({t});
	const methods = useZodForm<ILinkCandidateWithCompany>({
		inputSchema: graduateSearchCardActionsSchema
	});
	const onSubmit = async (data: ILinkCandidateWithCompany) => {
		await handleSubmit({payload: {...data}, type: 'link'});
	};
	const handleCloseModal = () => {
		methods.reset();
		handleModalClose();
	};

	return (
		<>
			<KbCardActionButton
				color="primary"
				icon={IconLinkPlus}
				onClick={handleModalOpen}
				tooltipTitle={t('link_candidate_with_company')}
			/>
			<KbModal
				modalSchema={{
					closeIcon: true,
					title: t('link_candidate_with_company'),
					disabled: !methods.formState.isValid
				}}
				isModalFooterDisabled={methods.formState.isLoading}
				opened={isOpenedLinkCandidateModal}
				setOpened={handleModalClose}
				onCloseModal={handleCloseModal}
				onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<Stack>
							{graduateSearchCardActionsSchema?.map((field) => {
								return <KbInputsRenderer key={field.name} inputSchema={field} />;
							})}
						</Stack>
					</form>
				</FormProvider>
			</KbModal>
		</>
	);
};

export default LinkCandidateWithCompany;
