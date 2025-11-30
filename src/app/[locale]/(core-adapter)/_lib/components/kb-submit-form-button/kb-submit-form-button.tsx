'use client';

import {MouseEventHandler, ReactNode} from 'react';
import {Box, BoxProps} from '@mantine/core';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

/**
 * KbSubmitFormButton component that wraps a KbButton inside a Box container.
 * Useful for form submit buttons with consistent wrapper styling.
 *
 * @param {BoxProps} [wrapperSchema] - Optional Mantine Box props for the wrapper
 * @param {IKbButton} buttonSchema - Schema for the KbButton component
 *
 * @example
 * ```tsx
 * <KbSubmitFormButton
 *   wrapperSchema={{w: {xs: '100%', md: '20%'}}}
 *   buttonSchema={{
 *     label: 'Submit',
 *     type: 'submit',
 *     loading: isLoading
 *   }}
 *   onClick={() => {
 *     console.log('Submit button clicked');
 *   }}
 * />
 * ```
 */
export const KbSubmitFormButton = ({
	wrapperSchema,
	buttonSchema,
	onClick
}: {
	wrapperSchema?: BoxProps;
	buttonSchema: IKbButton;
	onClick?: MouseEventHandler<HTMLButtonElement>;
}): ReactNode => {
	return (
		<Box
			w={{base: '100%', md: '20%'}}
			maw={{base: '100%', md: '150px'}}
			{...wrapperSchema}
		>
			<KbButton schema={buttonSchema} onClick={onClick} />
		</Box>
	);
};

export default KbSubmitFormButton;
