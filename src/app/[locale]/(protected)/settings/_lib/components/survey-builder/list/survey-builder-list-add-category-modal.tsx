import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {useSurveyBuilderListAddCategoryModalForm} from '@settings/_lib/hooks/survey-builder/use-survey-builder-list-add-category-modal-form';
import {ISurveyBuilderListAddCategoryModalProps} from '@settings/_lib/models/survey-builder.interface';
import {SurveyBuilderListAddCategoryModalLoading} from './survey-builder-list-add-category-modal-loading';
import {handleFormErrors} from '@bloovo/web-core/error';

export const SurveyBuilderListAddCategoryModal = ({
	opened,
	onClose,
	onAddCategory
}: ISurveyBuilderListAddCategoryModalProps): React.ReactElement => {
	const {methods, inputSchemas, isLoadingLanguages, modalSchema, onSubmit} = useSurveyBuilderListAddCategoryModalForm(
		{onClose, onAddCategory, isModalOpen: opened}
	);

	return (
		<KbModal
			modalSchema={modalSchema}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			onCloseModal={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
					{isLoadingLanguages ? (
						<SurveyBuilderListAddCategoryModalLoading />
					) : (
						<Stack>
							{inputSchemas.map((schema) => (
								<KbInputsRenderer key={schema.name} inputSchema={schema} />
							))}
						</Stack>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
