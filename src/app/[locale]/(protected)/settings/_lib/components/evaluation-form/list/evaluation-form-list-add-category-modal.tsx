import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {useEvaluationFormListAddCategoryModalForm} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-add-category-modal-form';
import {IEvaluationFormListAddCategoryModalProps} from '@settings/_lib/models/evaluation-form.interface';
import {EvaluationFormListAddCategoryModalLoading} from './evaluation-form-list-add-category-modal-loading';

export const EvaluationFormListAddCategoryModal = ({
	opened,
	onClose,
	onAddCategory
}: IEvaluationFormListAddCategoryModalProps): React.ReactElement => {
	const {methods, inputSchemas, isLoadingLanguages, modalSchema, onSubmit} =
		useEvaluationFormListAddCategoryModalForm({onClose, onAddCategory, isModalOpen: opened});

	return (
		<KbModal
			modalSchema={modalSchema}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			onCloseModal={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					{isLoadingLanguages ? (
						<EvaluationFormListAddCategoryModalLoading />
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
