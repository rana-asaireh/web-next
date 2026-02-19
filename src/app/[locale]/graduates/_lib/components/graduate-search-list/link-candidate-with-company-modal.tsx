import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbInputsRenderer, KbModal} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useLinkCandidateWithCompany} from '@graduates/_lib/hooks/use-link-candidate-with-company';
import {ILinkCandidateWithCompany} from '@graduates/_lib/models/graduate-search-list.interface';

const LinkCandidateWithCompany = ({
	isModalOpen,
	handleModalClose
}: {
	isModalOpen: boolean;
	handleModalClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('graduate_search');
	const {methods, handleSubmit, graduateSearchCardActionsSchema} = useLinkCandidateWithCompany({handleModalClose});

	const onSubmit = async (data: ILinkCandidateWithCompany) => {
		await handleSubmit({payload: {...data}});
	};

	return (
		<KbModal
			modalSchema={{
				size: 'sm',
				closeIcon: true,
				title: t('link_candidate_with_company'),
				disabled: methods.formState.isLoading || methods.formState.isValid
			}}
			opened={isModalOpen}
			setOpened={handleModalClose}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			allowedUserTypes={[USER_TYPE.ADMIN]}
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
