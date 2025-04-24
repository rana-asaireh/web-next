import {Flex} from '@mantine/core';
import React from 'react';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {getCloseButtonProps, getSubmitButtonProps} from '@core/utils/modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE} from '@core/ui/components/jb-modal/models/modal.type';
import classes from '@core/ui/components/jb-modal/style/js-modal-footer.module.css';
import {USER_TYPE} from '@/core/constants/general';

const JbModalFooter: React.FC<{
	modalSchema: IJbModalSchema;
	isModalFooterDisabled?: boolean;
	requiredPermissions?: string[];
	onSubmitClick?: () => void;
	onCloseModal?: () => void;
}> = ({
	modalSchema,
	isModalFooterDisabled,
	requiredPermissions,
	onSubmitClick,
	onCloseModal
}) => {
	const t = useTranslations('core');
	const closeButtonProps = getCloseButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled
	});
	const submitButtonProps = getSubmitButtonProps({
		modalSchema,
		t,
		isModalFooterDisabled
	});

	const footerContent = !modalSchema.footer ? (
		<>
			<JbButton
				schema={closeButtonProps}
				onClick={onCloseModal}
			></JbButton>
			<JbButton
				schema={{
					...submitButtonProps,
					requiredPermissions,
					allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
				}}
				onClick={onSubmitClick}
			></JbButton>
		</>
	) : (
		<>{modalSchema.footer}</>
	);

	const propsFooter = {
		...(modalSchema.type !== MODAL_TYPE.DANGER && {
			justify: 'flex-end'
		}),
		...(modalSchema.growSubmitButtons && {
			w: '100%',
			gap: 'md'
		})
	};

	return (
		<Flex p="lg" className={classes.footer} {...propsFooter}>
			{footerContent}
		</Flex>
	);
};

export default JbModalFooter;
