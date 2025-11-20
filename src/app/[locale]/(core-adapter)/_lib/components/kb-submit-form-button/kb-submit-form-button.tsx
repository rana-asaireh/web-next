'use client';

import {ReactNode} from 'react';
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
 * />
 * ```
 */
export const KbSubmitFormButton = ({
	wrapperSchema,
	buttonSchema
}: {
	wrapperSchema?: BoxProps;
	buttonSchema: IKbButton;
}): ReactNode => {
	return (
		<Box
			w={{xs: '100%', md: '20%'}}
			maw={{xs: '100%', md: '200px'}}
			{...wrapperSchema}
		>
			<KbButton schema={buttonSchema} />
		</Box>
	);
};

export default KbSubmitFormButton;
