import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useCandidateCompanyActions} from '@graduates/_lib/hooks/use-candidate-company-actions';
import {ILinkCandidateWithCompany} from '@graduates/_lib/models/graduate-search-list.interface';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getGraduateSearchCardActionsSchema} from '@graduates/_lib/utils/graduate-search-schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const LinkCandidateWithCompany = ({
	isModalOpen,
	handleModalClose
}: {
	isModalOpen: boolean;
	handleModalClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('graduate_search');
	const {handleSubmit} = useCandidateCompanyActions({handleModalClose});
	const graduateSearchCardActionsSchema = getGraduateSearchCardActionsSchema({t});
	const methods = useZodForm<ILinkCandidateWithCompany>({
		inputSchema: graduateSearchCardActionsSchema
	});
	const onSubmit = async (data: ILinkCandidateWithCompany) => {
		await handleSubmit({payload: {...data}, type: 'link'});
	};

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				title: t('link_candidate_with_company')
			}}
			isModalFooterDisabled={methods.formState.isLoading || methods.formState.isValid}
			opened={isModalOpen}
			setOpened={handleModalClose}
			onCloseModal={handleModalClose}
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
	);
};

export default LinkCandidateWithCompany;
